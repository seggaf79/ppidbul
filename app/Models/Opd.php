<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['name', 'singkatan'])]
class Opd extends Model
{
    use HasFactory;

    /**
     * Get the users associated with this OPD.
     */
    public function users(): HasMany
    {
        return $this->hasMany(User::class, 'opd_id');
    }
}
