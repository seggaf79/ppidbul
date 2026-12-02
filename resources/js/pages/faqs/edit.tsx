import React from 'react';
import { useForm, Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Save } from 'lucide-react';
import InputError from '@/components/input-error';

interface FaqItem {
    id: number;
    question: string;
    answer: string;
    sort_order: number;
    is_published: boolean;
}

export default function EditFaq({ faq }: { faq: FaqItem }) {
    const { data, setData, put, processing, errors } = useForm({
        question: faq.question || '',
        answer: faq.answer || '',
        sort_order: faq.sort_order ?? 0,
        is_published: faq.is_published ?? true,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        put(`/admin/faqs/${faq.id}`);
    };

    return (
        <>
            <Head title="Edit FAQ" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                
                {/* Header */}
                <div className="flex items-center gap-3">
                    <Link href="/admin/faqs">
                        <Button size="icon" variant="outline" className="h-9 w-9">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Edit FAQ
                        </h1>
                        <p className="text-xs text-neutral-500">
                            Perbarui pertanyaan, jawaban, urutan, atau status publikasi FAQ.
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="max-w-3xl space-y-6">
                    <Card className="border border-neutral-200 dark:border-neutral-800">
                        <CardHeader className="border-b border-neutral-100 pb-6 dark:border-neutral-800">
                            <CardTitle className="text-lg font-bold text-slate-800 dark:text-slate-100">
                                Formulir Edit FAQ
                            </CardTitle>
                            <CardDescription>
                                Perbarui detail pertanyaan dan simpan perubahan.
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-6 pt-6">
                            
                            {/* Question */}
                            <div className="space-y-2">
                                <Label htmlFor="question">Pertanyaan</Label>
                                <textarea
                                    id="question"
                                    value={data.question}
                                    onChange={(e) => setData('question', e.target.value)}
                                    rows={3}
                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200"
                                    placeholder="Contoh: Bagaimana cara mengajukan Permohonan Informasi Publik?"
                                    required
                                />
                                <InputError message={errors.question} />
                            </div>

                            {/* Answer */}
                            <div className="space-y-2">
                                <Label htmlFor="answer">Jawaban</Label>
                                <textarea
                                    id="answer"
                                    value={data.answer}
                                    onChange={(e) => setData('answer', e.target.value)}
                                    rows={8}
                                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200"
                                    placeholder="Jelaskan jawaban secara lengkap dan jelas di sini..."
                                    required
                                />
                                <InputError message={errors.answer} />
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                
                                {/* Sort Order */}
                                <div className="space-y-2">
                                    <Label htmlFor="sort_order">Urutan Tampilan</Label>
                                    <Input
                                        id="sort_order"
                                        type="number"
                                        min="0"
                                        value={data.sort_order}
                                        onChange={(e) => setData('sort_order', parseInt(e.target.value) || 0)}
                                        placeholder="0"
                                        required
                                    />
                                    <InputError message={errors.sort_order} />
                                </div>

                                {/* Status */}
                                <div className="space-y-2">
                                    <Label htmlFor="is_published">Status Visibilitas</Label>
                                    <select
                                        id="is_published"
                                        value={data.is_published ? '1' : '0'}
                                        onChange={(e) => setData('is_published', e.target.value === '1')}
                                        className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none dark:border-neutral-800 dark:bg-slate-900 text-neutral-800 dark:text-neutral-200"
                                        required
                                    >
                                        <option value="1">Diterbitkan (Published)</option>
                                        <option value="0">Draf (Draft)</option>
                                    </select>
                                    <InputError message={errors.is_published} />
                                </div>

                            </div>
                        </CardContent>

                        <CardFooter className="flex items-center justify-end border-t border-neutral-100 p-6 dark:border-neutral-800">
                            <Button
                                type="submit"
                                disabled={processing}
                                className="inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700 md:w-auto"
                            >
                                {processing ? (
                                    <>
                                        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                                        Menyimpan...
                                    </>
                                ) : (
                                    <>
                                        Simpan Perubahan
                                        <Save className="ml-2 h-4 w-4" />
                                    </>
                                )}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
        </>
    );
}

EditFaq.layout = {
    breadcrumbs: [
        {
            title: 'Kelola FAQ',
            href: '/admin/faqs',
        },
        {
            title: 'Edit FAQ',
            href: '',
        },
    ],
};
