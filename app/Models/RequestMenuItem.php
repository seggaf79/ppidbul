<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['title', 'type', 'page_id', 'module_route', 'sort_order', 'is_active', 'is_button', 'url'])]
class RequestMenuItem extends Model
{
    use HasFactory;

    protected $casts = [
        'is_active' => 'boolean',
        'is_button' => 'boolean',
    ];

    /**
     * Get the static page linked to this menu item.
     */
    public function page(): BelongsTo
    {
        return $this->belongsTo(Page::class, 'page_id');
    }

    /**
     * Resolve the target URL for this menu item.
     */
    public function getUrl(): string
    {
        if ($this->type === 'page') {
            return $this->page ? '/halaman/' . $this->page->slug : '#';
        }

        if ($this->type === 'url') {
            return $this->url ?? '#';
        }

        switch ($this->module_route) {
            case 'permohonan.create':
                return '/permohonan/baru';
            case 'permohonan.lacak':
                return '/permohonan/lacak';
            case 'keberatan.create':
                return '/keberatan/baru';
            case 'keberatan.lacak':
                return '/keberatan/lacak';
            case 'faq.index':
                return '/faq';
            case 'berita.index':
                return '/berita';
            case 'kontak.index':
                return '/kontak-kami';
            case 'download.public.index':
                return '/download';
            case 'survei.index':
                return '/survei';
            case 'dip.public.index':
                return '/dip';
            default:
                return '#';
        }
    }
}
