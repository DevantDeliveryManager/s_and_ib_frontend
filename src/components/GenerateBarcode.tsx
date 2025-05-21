import Barcode from "react-barcode"


const GenerateBarcode = (props: any) => {
  const { value, height, width } = props
  return (
    <Barcode value={value} height={height} width={width} fontSize={15} />
  )
}

export default GenerateBarcode