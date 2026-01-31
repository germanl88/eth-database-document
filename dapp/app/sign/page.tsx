'use client';

import { useState } from 'react';
import { FileUpload } from '../../components/FileUpload';
import { DocumentSigner } from '../../components/DocumentSigner';
import { PenTool } from 'lucide-react';

export default function SignPage() {
    const [currentFile, setCurrentFile] = useState<{ file: File; hash: string } | null>(null);

    const handleFileHashCalculated = (file: File, hash: string) => {
        setCurrentFile({ file, hash });
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold flex items-center gap-3">
                    <PenTool className="w-8 h-8 text-primary" />
                    Sign Document
                </h1>
                <p className="text-muted-foreground mt-2">
                    Upload a file to calculate its hash and sign it on the blockchain.
                </p>
            </div>

            <div className="glass-card p-6 rounded-2xl">
                {currentFile ? (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4 p-4 rounded-xl bg-background/50 border border-border">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
                                📄
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-semibold truncate">{currentFile.file.name}</p>
                                <p className="text-xs text-muted-foreground">
                                    {(currentFile.file.size / 1024).toFixed(2)} KB
                                </p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-emerald-500">
                                ✓ SHA-256 Hash Calculated
                            </label>
                            <code className="block p-4 rounded-xl bg-muted border border-border text-foreground font-mono text-xs break-all">
                                {currentFile.hash}
                            </code>
                        </div>

                        <DocumentSigner
                            documentHash={currentFile.hash}
                            fileName={currentFile.file.name}
                            onSuccess={() => setCurrentFile(null)}
                            onCancel={() => setCurrentFile(null)}
                        />
                    </div>
                ) : (
                    <FileUpload onHashCalculated={handleFileHashCalculated} />
                )}
            </div>
        </div>
    );
}
