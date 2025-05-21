import { zoomies } from 'ldrs'
import { memo } from 'react';


const Loading = () => {
    zoomies.register();

    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                height: "70vh",
            }}
        >
            <l-zoomies
                size="120"
                stroke="8"
                bg-opacity="0.2"
                speed="1.0"
                color="#832729"
            ></l-zoomies>
        </div>
    )
}

export default memo(Loading)