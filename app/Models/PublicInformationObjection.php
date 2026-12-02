<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'reg_number',
    'request_reg_number',
    'info_purpose',
    'name',
    'address',
    'occupation',
    'email',
    'phone',
    'proxy_name',
    'proxy_address',
    'proxy_phone',
    'proxy_letter_path',
    'reasons',
    'case_position',
    'signature_path',
    'status',
    'rejection_reason',
    'accepted_by_id',
])]
class PublicInformationObjection extends Model
{
    use HasFactory;

    /**
     * The accessors to append to the model's array form.
     *
     * @var array
     */
    protected $appends = [
        'signature_url',
        'proxy_letter_url',
        'accepted_by_officer',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'reasons' => 'array',
    ];

    /**
     * Boot the model.
     */
    protected static function booted()
    {
        static::creating(function ($model) {
            // Generate a unique registration number: KEB-xxxxxxxx
            do {
                $regNumber = 'KEB-'.str_pad(random_int(0, 99999999), 8, '0', STR_PAD_LEFT);
            } while (static::where('reg_number', $regNumber)->exists());

            $model->reg_number = $regNumber;
        });
    }

    /**
     * Get the URL for the signature image.
     */
    public function getSignatureUrlAttribute()
    {
        return $this->signature_path ? asset('storage/'.$this->signature_path) : null;
    }

    /**
     * Get the URL for the proxy letter file.
     */
    public function getProxyLetterUrlAttribute()
    {
        return $this->proxy_letter_path ? asset('storage/'.$this->proxy_letter_path) : null;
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
