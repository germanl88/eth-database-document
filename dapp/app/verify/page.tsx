'use client';

import { DocumentVerifier } from '../../components/DocumentVerifier';
import { ShieldCheck } from 'lucide-react';

export default function VerifyPage() {
    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                    <ShieldCheck className="w-8 h-8 text-primary" />
                    Verify Document
                </h1>
                <p className="text-muted-foreground mt-2">
                    Verify the authenticity and integrity of a document by uploading it or entering its hash.
                </p>
            </div>

            <div className="glass-card p-6 rounded-2xl">
                <DocumentVerifier />
            </div>
        </div>
    );
}
