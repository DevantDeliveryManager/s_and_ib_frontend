import React, { memo } from 'react';
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api';
import { FaTruckMoving } from 'react-icons/fa';
import { FaDoorOpen, FaDoorClosed } from 'react-icons/fa6';
import { BsSpeedometer2 } from 'react-icons/bs';
import { MdGpsFixed } from 'react-icons/md';
import { PiWarningCircleBold } from 'react-icons/pi';

interface VehicleData {
    vehiclenumber: string;
    latitude: number;
    longitude: number;
    speed: number;
    cabinDoor: boolean;
    cargoDoor: boolean;
    panic: boolean;
    timestamp: number;
}

interface VehicleCardProps {
    vehicle: VehicleData;
    apiKey?: string;
}

const formatCoord = (val: number) => val.toFixed(4);
const formatDate = (ts: number) => new Date(ts).toLocaleString();

const mapContainerStyle = {
    width: '100%',
    height: '100%',
    minHeight: '260px',
    borderRadius: '0 0.75rem 0.75rem 0'
};

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle }) => {
    const {
        vehiclenumber,
        latitude,
        longitude,
        speed,
        cabinDoor,
        cargoDoor,
        panic,
        timestamp
    } = vehicle;

    const movementBadge = speed > 0 ? 'Moving' : 'Idle';
    const movementColor = speed > 0 ? 'bg-success' : 'bg-secondary';
    const panicColor = panic ? 'bg-danger' : 'bg-secondary';
    const borderColor = panic ? '#dc3545' : speed > 0 ? '#198754' : '#6c757d';

    return (
        <div
            className="mb-4"
            style={{
                borderLeft: `6px solid ${borderColor}`,
                borderRadius: '0.75rem',
                boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                backgroundColor: '#fff',
                fontSize: '1.1rem'
            }}
            onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = 'scale(1.01)';
                el.style.boxShadow = '0 0.75rem 1.5rem rgba(0,0,0,0.2)';
            }}
            onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.transform = 'scale(1)';
                el.style.boxShadow = '0 0.5rem 1rem rgba(0, 0, 0, 0.1)';
            }}
        >
            <div className="row g-0">
                <div className="col-md-5 p-4 d-flex flex-column justify-content-between" style={{ backgroundColor: '#f9f9f9' }}>
                    <header className="d-flex justify-content-between align-items-center mb-3">
                        <h5 className="m-0 d-flex align-items-center gap-2 fw-bold text-primary" style={{ fontSize: '1.3rem' }}>
                            <FaTruckMoving /> {vehiclenumber}
                        </h5>
                        <span className={`badge ${movementColor}`} style={{ padding: '0.5em 0.75em', borderRadius: '0.5rem', fontSize: '1rem' }}>{movementBadge}</span>
                    </header>

                    <ul className="list-group list-group-flush mb-3" style={{ fontSize: '1.05rem' }}>
                        <li className="list-group-item px-0 border-0 d-flex justify-content-between align-items-center">
                            <span className="d-flex align-items-center gap-2">
                                <BsSpeedometer2 /> Speed
                            </span>
                            <strong>{speed} km/h</strong>
                        </li>
                        <li className="list-group-item px-0 border-0 d-flex justify-content-between align-items-center">
                            <span className="d-flex align-items-center gap-2">
                                <MdGpsFixed /> Location
                            </span>
                            <span className="text-end">
                                <span className="badge bg-light text-dark me-1">{formatCoord(latitude)}</span>
                                <span className="badge bg-light text-dark">{formatCoord(longitude)}</span>
                            </span>
                        </li>
                        <li className="list-group-item px-0 border-0 d-flex justify-content-between align-items-center">
                            <span className="d-flex align-items-center gap-2">
                                <FaDoorClosed /> Cabin Door
                            </span>
                            <span className={`badge ${cabinDoor ? 'bg-danger' : 'bg-success'}`} style={{ borderRadius: '0.5rem' }}>
                                {cabinDoor ? 'Open' : 'Closed'}
                            </span>
                        </li>
                        <li className="list-group-item px-0 border-0 d-flex justify-content-between align-items-center">
                            <span className="d-flex align-items-center gap-2">
                                <FaDoorOpen /> Cargo Door
                            </span>
                            <span className={`badge ${cargoDoor ? 'bg-danger' : 'bg-success'}`} style={{ borderRadius: '0.5rem' }}>
                                {cargoDoor ? 'Open' : 'Closed'}
                            </span>
                        </li>
                        <li className="list-group-item px-0 border-0 d-flex justify-content-between align-items-center">
                            <span className="d-flex align-items-center gap-2">
                                <PiWarningCircleBold /> Panic
                            </span>
                            <span className={`badge ${panicColor}`} style={{ borderRadius: '0.5rem' }}>{panic ? 'Active' : 'Normal'}</span>
                        </li>
                    </ul>

                    <footer className="small text-muted" style={{ fontSize: '1rem' }}>
                        Last updated: <strong>{formatDate(timestamp)}</strong>
                    </footer>
                </div>

                <div className="col-md-7">
                    <LoadScript googleMapsApiKey={"AIzaSyAK5ndKV1GKCjUrbpOE6d0zr3hLJfI29FE"} loadingElement={<div className="p-5 text-center">Loading map…</div>}>
                        <GoogleMap
                            mapContainerStyle={mapContainerStyle}
                            center={{ lat: latitude, lng: longitude }}
                            zoom={18}
                            options={{ disableDefaultUI: true }}
                        >
                            <Marker position={{ lat: latitude, lng: longitude }} title={vehiclenumber} />
                        </GoogleMap>
                    </LoadScript>
                </div>
            </div>
        </div>
    );
};

export default memo(VehicleCard);