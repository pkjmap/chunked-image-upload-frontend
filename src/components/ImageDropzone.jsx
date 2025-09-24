import { useEffect, useRef } from 'react';
import Dropzone from 'dropzone';
import 'dropzone/dist/dropzone.css';


Dropzone.autoDiscover = false;


export default function ImageDropzone() {
    const dzRef = useRef(null);


    useEffect(() => {
        const dropzone = new Dropzone(dzRef.current, {
        url: 'http://localhost:8000/upload',
        method: 'post',
        paramName: 'file',
        maxFilesize: 20, // MB
        acceptedFiles: 'image/*',


        chunking: true,
        forceChunking: true,
        chunkSize: 2 * 1024 * 1024, // 2MB
        parallelChunkUploads: false,
        retryChunks: true,
        retryChunksLimit: 3,


        renameFilename: null,


        headers: {
            'X-Requested-With': 'XMLHttpRequest',
            'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        },


        init: function() {
        this.on('sending', function(file, xhr, formData) {
            // You can append extra data here (e.g. product id)
        });


        this.on('success', function(file, response) {
            console.log('Upload complete', response);

        });


        this.on('error', function(file, err) {
            console.error('Upload error', err);
        });


        this.on('chunkingprogress', function(file, progress) {

        console.log('chunk progress', progress);
        });
        }
        });


        return () => dropzone.destroy();
    }, []);


    return (
    <div>
        <div ref={dzRef} className="dropzone" style={{ minHeight: 200, border: '2px dashed #ccc', padding: 20 }}>
            <div className="dz-message">Drop images here or click to upload</div>
        </div>
    </div>
    );
}