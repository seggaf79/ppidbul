<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    /**
     * Display the public contact form page.
     */
    public function showForm(): Response
    {
        $num1 = rand(1, 10);
        $num2 = rand(1, 10);
        session(['contact_captcha' => $num1 + $num2]);

        return Inertia::render('kontak/index', [
            'captcha_question' => "$num1 + $num2",
        ]);
    }

    /**
     * Handle public contact form submission.
     */
    public function submitForm(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'subject' => 'required|string|max:255',
            'message' => 'required|string|max:5000',
            'captcha' => 'required|numeric',
        ]);

        if ($request->input('captcha') != session('contact_captcha')) {
            $request->session()->forget('contact_captcha');
            return back()->withErrors(['captcha' => 'Jawaban captcha salah. Silakan coba lagi.'])->withInput();
        }

        // Success, forget captcha
        $request->session()->forget('contact_captcha');

        // Create database record
        ContactMessage::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'subject' => $validated['subject'],
            'message' => $validated['message'],
            'is_read' => false,
        ]);

        return back()->with('success', 'Pesan Anda berhasil terkirim. Terima kasih!');
    }

    /**
     * Display a listing of messages for super_admin.
     */
    public function index(Request $request): Response
    {
        $query = ContactMessage::query();

        if ($request->filled('search')) {
            $search = $request->input('search');
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('subject', 'like', "%{$search}%")
                  ->orWhere('message', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $status = $request->input('status');
            if ($status === 'unread') {
                $query->where('is_read', false);
            } elseif ($status === 'read') {
                $query->where('is_read', true);
            }
        }

        $contacts = $query->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('contacts/index', [
            'contacts' => $contacts,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    /**
     * Display the specified contact message details.
     */
    public function show($id): Response
    {
        $contact = ContactMessage::findOrFail($id);

        if (!$contact->is_read) {
            $contact->update(['is_read' => true]);
        }

        return Inertia::render('contacts/show', [
            'contact' => $contact,
        ]);
    }

    /**
     * Remove the specified message.
     */
    public function destroy($id): RedirectResponse
    {
        $contact = ContactMessage::findOrFail($id);
        $contact->delete();

        return redirect()->route('admin.contacts.index')
            ->with('success', 'Pesan kontak berhasil dihapus.');
    }
}
