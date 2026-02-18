import React from 'react';

const ContextHeader = ({ title, description }) => {
    return (
        <div className="py-6 mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">{title}</h1>
            <p className="text-gray-600 text-lg leading-relaxed">
                {description}
            </p>
        </div>
    );
};

export default ContextHeader;
