<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable(['title', 'type', 'page_id', 'module_route', 'sort_order', 'is_active', 'url', 'parent_id'])]
class MenuItem extends Model
{
    use HasFactory;

    protected $casts = [
        'is_active' => 'boolean',
    ];

    /**
     * Get the parent menu item.
     */
    public function parent(): BelongsTo
    {
        return $this->belongsTo(MenuItem::class, 'parent_id');
    }

    /**
     * Get the child menu items.
     */
    public function children()
    {
        return $this->hasMany(MenuItem::class, 'parent_id')->orderBy('sort_order', 'asc');
    }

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
            case 'faq.index':
                return '/faq';
            case 'berita.index':
                return '/berita';
            case 'permohonan.create':
                return '/permohonan/baru';
            case 'permohonan.lacak':
                return '/permohonan/lacak';
            case 'keberatan.create':
                return '/keberatan/baru';
            case 'keberatan.lacak':
                return '/keberatan/lacak';
            default:
                return '#';
        }
    }
}
