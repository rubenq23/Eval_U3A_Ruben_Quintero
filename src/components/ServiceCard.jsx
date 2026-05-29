import React from 'react';

const ServiceCard = ({ title, description, image, serviceId }) => {
  return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg border border-gray-200 p-4 bg-white">
      <img className="w-full h-48 object-cover" src={image} alt={title} />
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2 text-black">{title}</div>
        <p className="text-gray-700 text-base">{description}</p>
      </div>
      <div className="px-6 pt-4 pb-2">
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          onClick={() => alert(`Contactando por: ${serviceId}`)}
        >
          Contáctanos
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;