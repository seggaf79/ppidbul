<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'reg_number',
    'name',
    'address',
    'phone',
    'email',
    'occupation',
    'info_details',
    'info_purpose',
    'obtain_method',
    'copy_format',
    'identity_proof_path',
    'signature_path',
    'status',
    'rejection_reason',
    'accepted_by_id',
    'completed_document_path',
])]
class PublicInformationRequest extends Model
{
    use HasFactory;

    /**
     * The accessors to append to the model's array form.
     *
     * @var array
     */
    protected $appends = [
        'identity_proof_url',
        'signature_url',
        'accepted_by_officer',
        'completed_document_url',
    ];

    /**
     * Boot the model.
     */
    protected static function booted()
    {
        static::creating(function ($model) {
            // Generate a unique registration number: PPID-xxxxxxxx
            do {
                $regNumber = 'PPID-'.str_pad(random_int(0, 99999999), 8, '0', STR_PAD_LEFT);
            } while (static::where('reg_number', $regNumber)->exists());

            $model->reg_number = $regNumber;
        });
    }

    /**
     * Get the URL for the identity proof file.
     */
    public function getIdentityProofUrlAttribute()
    {
        return $this->identity_proof_path ? asset('storage/'.$this->identity_proof_path) : null;
    }

    /**
     * Get the URL for the signature image.
     */
    public function getSignatureUrlAttribute()
    {
        return $this->signature_path ? asset('storage/'.$this->signature_path) : null;
    }

    /**
     * Get the URL for the completed document file.
     */
    public function getCompletedDocumentUrlAttribute()
    {
        return $this->completed_document_path ? asset('storage/'.$this->completed_document_path) : null;
    }

    /**
     * Get the officer who accepted the request.
     */
    public function getAcceptedByOfficerAttribute()
    {
        if ($this->accepted_by_id) {
            $user = User::find($this->accepted_by_id);
            if ($user) {
                return [
                    'name' => $user->name,
                    'nip' => $user->nip,
                    'jabatan' => $user->jabatan,
                    'signature_url' => $user->signature_url,
                ];
            }
        }

        return null;
    }

    /**
     * Get the officer relationship.
     */
    public function acceptedBy()
    {
        return $this->belongsTo(User::class, 'accepted_by_id');
    }
}
