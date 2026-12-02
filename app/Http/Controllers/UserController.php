<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Opd;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    /**
     * Display a listing of the users.
     */
    public function index(Request $request): Response
    {
        $query = User::query();

        // Search by name, email, NIP, or OPD
        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('nip', 'like', "%{$search}%")
                    ->orWhere('opd', 'like', "%{$search}%");
            });
        }

        // Filter by role
        if ($request->filled('role')) {
            $query->where('role', $request->input('role'));
        }

        $users = $query->orderBy('name', 'asc')->paginate(10)->withQueryString();

        return Inertia::render('users/index', [
            'users' => $users,
            'filters' => $request->only(['search', 'role']),
        ]);
    }

    /**
     * Show the form for creating a new user.
     */
    public function create(): Response
    {
        return Inertia::render('users/create', [
            'opdList' => Opd::orderBy('name', 'asc')->get(['id', 'name', 'singkatan']),
        ]);
    }

    /**
     * Store a newly created user in storage.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => ['required', Password::defaults()],
            'role' => 'required|string|in:super_admin,admin,opd',
            'opd_id' => 'nullable|exists:opds,id',
            'nip' => 'nullable|string|max:50',
            'jabatan' => 'nullable|string|max:255',
            'signature' => 'nullable|string', // Base64 data URL
        ]);

        if ($validated['role'] === 'super_admin' || $validated['role'] === 'admin') {
            $validated['opd_id'] = null;
            $validated['opd'] = 'PPID Utama';
        } else {
            $request->validate([
                'opd_id' => 'required|exists:opds,id',
            ]);
            $opd = Opd::findOrFail($request->input('opd_id'));
            $validated['opd_id'] = $opd->id;
            $validated['opd'] = $opd->name;
        }

        // Process signature base64
        if ($request->filled('signature')) {
            $signatureData = $request->input('signature');
            if (preg_match('/^data:image\/(\w+);base64,/', $signatureData, $type)) {
                $data = substr($signatureData, strpos($signatureData, ',') + 1);
                $data = base64_decode($data);

                if (! Storage::disk('public')->exists('signatures')) {
                    Storage::disk('public')->makeDirectory('signatures');
                }

                $filename = 'signatures/'.uniqid().'.png';
                Storage::disk('public')->put($filename, $data);
                $validated['signature_path'] = $filename;
            }
        }

        $validated['password'] = Hash::make($validated['password']);

        unset($validated['signature']);

        User::create($validated);

        return redirect()->route('admin.users.index')
            ->with('success', 'Pengguna berhasil ditambahkan.');
    }

    /**
     * Show the form for editing the specified user.
     */
    public function edit($id): Response
    {
        $user = User::findOrFail($id);
        $user->append('signature_url');

        return Inertia::render('users/edit', [
            'userDetails' => $user,
            'opdList' => Opd::orderBy('name', 'asc')->get(['id', 'name', 'singkatan']),
        ]);
    }

    /**
     * Update the specified user in storage.
     */
    public function update(Request $request, $id): RedirectResponse
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,'.$user->id,
            'password' => ['nullable', Password::defaults()],
            'role' => 'required|string|in:super_admin,admin,opd',
            'opd_id' => 'nullable|exists:opds,id',
            'nip' => 'nullable|string|max:50',
            'jabatan' => 'nullable|string|max:255',
            'signature' => 'nullable|string', // Base64 data URL
        ]);

        if ($validated['role'] === 'super_admin' || $validated['role'] === 'admin') {
            $validated['opd_id'] = null;
            $validated['opd'] = 'PPID Utama';
        } else {
            $request->validate([
                'opd_id' => 'required|exists:opds,id',
            ]);
            $opd = Opd::findOrFail($request->input('opd_id'));
            $validated['opd_id'] = $opd->id;
            $validated['opd'] = $opd->name;
        }

        // Handle password updates
        if ($request->filled('password')) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        // Process signature base64 if a new one is drawn
        if ($request->filled('signature')) {
            $signatureData = $request->input('signature');
            if (preg_match('/^data:image\/(\w+);base64,/', $signatureData, $type)) {
                $data = substr($signatureData, strpos($signatureData, ',') + 1);
                $data = base64_decode($data);

                // Delete old signature
                if ($user->signature_path) {
                    Storage::disk('public')->delete($user->signature_path);
                }

                if (! Storage::disk('public')->exists('signatures')) {
                    Storage::disk('public')->makeDirectory('signatures');
                }

                $filename = 'signatures/'.uniqid().'.png';
                Storage::disk('public')->put($filename, $data);
                $validated['signature_path'] = $filename;
            }
        }

        unset($validated['signature']);

        $user->update($validated);

        return redirect()->route('admin.users.index')
            ->with('success', 'Profil pengguna berhasil diperbarui.');
    }

    /**
     * Remove the specified user from storage.
     */
    public function destroy($id): RedirectResponse
    {
        $user = User::findOrFail($id);

        // Prevent self-deletion
        if (auth()->id() === $user->id) {
            return redirect()->route('admin.users.index')
                ->with('error', 'Anda tidak dapat menghapus akun Anda sendiri.');
        }

        // Delete signature file
        if ($user->signature_path) {
            Storage::disk('public')->delete($user->signature_path);
        }

        $user->delete();

        return redirect()->route('admin.users.index')
            ->with('success', 'Pengguna berhasil dihapus.');
    }
}
