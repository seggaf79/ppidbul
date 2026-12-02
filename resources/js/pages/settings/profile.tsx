import React from 'react';
import { Form, Head, usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { SignaturePad } from '@/components/signature-pad';
import ProfileController from '@/actions/App/Http/Controllers/Settings/ProfileController';
import DeleteUser from '@/components/delete-user';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/profile';
import { send } from '@/routes/verification';
import type { Auth } from '@/types';

type PageProps = {
    auth: Auth;
};

export default function Profile({
    mustVerifyEmail,
    status,
}: {
    mustVerifyEmail: boolean;
    status?: string;
}) {
    const { auth } = usePage<PageProps>().props;
    const [signature, setSignature] = React.useState('');

    return (
        <>
            <Head title="Profile settings" />

            <h1 className="sr-only">Profile settings</h1>

            <div className="space-y-6">
                <Heading
                    variant="small"
                    title="Profile"
                    description="Update your name and email address"
                />

                <Form
                    {...ProfileController.update.form()}
                    options={{
                        preserveScroll: true,
                    }}
                    className="space-y-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="name">Name</Label>

                                <Input
                                    id="name"
                                    className="mt-1 block w-full"
                                    defaultValue={auth.user.name}
                                    name="name"
                                    required
                                    autoComplete="name"
                                    placeholder="Full name"
                                />

                                <InputError
                                    className="mt-2"
                                    message={errors.name}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email">Email address</Label>

                                <Input
                                    id="email"
                                    type="email"
                                    className="mt-1 block w-full"
                                    defaultValue={auth.user.email}
                                    name="email"
                                    required
                                    autoComplete="username"
                                    placeholder="Email address"
                                />

                                <InputError
                                    className="mt-2"
                                    message={errors.email}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="nip">NIP (Nomor Induk Pegawai)</Label>
                                <Input
                                    id="nip"
                                    className="mt-1 block w-full"
                                    defaultValue={auth.user.nip || ''}
                                    name="nip"
                                    placeholder="NIP Pegawai"
                                />
                                <InputError
                                    className="mt-2"
                                    message={errors.nip}
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="jabatan">Jabatan</Label>
                                <Input
                                    id="jabatan"
                                    className="mt-1 block w-full"
                                    defaultValue={auth.user.jabatan || ''}
                                    name="jabatan"
                                    placeholder="Jabatan Pegawai"
                                />
                                <InputError
                                    className="mt-2"
                                    message={errors.jabatan}
                                />
                            </div>

                            <div className="grid gap-4">
                                <Label>Tanda Tangan Petugas</Label>
                                {auth.user.signature_url && (
                                     <div className="space-y-1.5">
                                         <span className="text-xs text-neutral-400 font-semibold block">Tanda Tangan Saat Ini:</span>
                                         <div className="border border-neutral-200 dark:border-neutral-800 rounded bg-white p-2 flex justify-center max-w-[160px]">
                                             <img
                                                 src={auth.user.signature_url}
                                                 alt="Tanda Tangan Saat Ini"
                                                 className="h-16 w-auto object-contain"
                                             />
                                         </div>
                                     </div>
                                 )}
                                 <div className="space-y-1.5">
                                     <span className="text-xs text-neutral-400 font-semibold block">Ganti Tanda Tangan:</span>
                                     <SignaturePad onChange={url => setSignature(url)} />
                                     <input type="hidden" name="signature" value={signature} />
                                     <InputError
                                         className="mt-2"
                                         message={errors.signature}
                                     />
                                 </div>
                            </div>

                            {mustVerifyEmail &&
                                auth.user.email_verified_at === null && (
                                    <div>
                                        <p className="-mt-4 text-sm text-muted-foreground">
                                            Your email address is unverified.{' '}
                                            <Link
                                                href={send()}
                                                as="button"
                                                className="text-foreground underline decoration-neutral-300 underline-offset-4 transition-colors duration-300 ease-out hover:decoration-current! dark:decoration-neutral-500"
                                            >
                                                Click here to re-send the
                                                verification email.
                                            </Link>
                                        </p>

                                        {status ===
                                            'verification-link-sent' && (
                                            <div className="mt-2 text-sm font-medium text-green-600">
                                                A new verification link has been
                                                sent to your email address.
                                            </div>
                                        )}
                                    </div>
                                )}

                            <div className="flex items-center gap-4">
                                <Button
                                    disabled={processing}
                                    data-test="update-profile-button"
                                >
                                    Save
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </div>

            <DeleteUser />
        </>
    );
}

Profile.layout = {
    breadcrumbs: [
        {
            title: 'Profile settings',
            href: edit(),
        },
    ],
};
