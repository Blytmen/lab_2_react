
import React, { useEffect, useState } from 'react';

function Footer() {
    const [systemInfo, setSystemInfo] = useState({ userAgent: '', platform: '' });

    useEffect(() => {
        const info = {
            userAgent: navigator.userAgent,
            platform: navigator.platform
        };

        localStorage.setItem('systemInfo', JSON.stringify(info));
        setSystemInfo(info);
    }, []);

    return (
        <footer className="mt-12 pb-8 border-t border-slate-200">
            <div className="text-center pt-6 flex flex-col items-center gap-2">
                <h6 className="text-xs font-medium text-slate-400 uppercase tracking-widest hover:text-blue-500 transition-colors duration-300 cursor-default">
                    Дата останнього оновлення: 16.02.2026 о 23:20
                </h6>

                {systemInfo.userAgent && (
                    <div className="text-[10px] text-slate-400 leading-relaxed max-w-2xl opacity-70">
                        <p><strong>Браузер:</strong> {systemInfo.userAgent}</p>
                        <p><strong>Платформа:</strong> {systemInfo.platform}</p>
                    </div>
                )}
            </div>
        </footer>
    );
}

export default Footer;
