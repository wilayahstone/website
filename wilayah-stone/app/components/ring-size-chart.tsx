export const ringSizeChartRows = [
 ['6','L½','52'],
 ['6.5','M½','53'],
 ['7','N½','54'],
 ['7.5','O½','56'],
 ['8','P½','57'],
 ['8.5','Q½','58'],
 ['9','R½','60'],
 ['9.5','S½','61'],
 ['10','T½','62'],
 ['10.5','U½','63'],
 ['11','V½','65'],
 ['11.5','W½','66'],
 ['12','X½','67'],
 ['12.5','Y½','68'],
 ['13','Z½','70'],
] as const;

export function RingSizeChart(){
 return <div className="ring-size-chart">
  <div className="ring-size-chart-scroll">
   <table aria-label="US, UK and EU ring size equivalents">
    <caption>Approximate ring size equivalents</caption>
    <thead><tr><th scope="col">US</th><th scope="col">UK</th><th scope="col">EU</th></tr></thead>
    <tbody>{ringSizeChartRows.map(([us,uk,eu])=><tr key={us}><th scope="row">{us}</th><td>{uk}</td><td>{eu}</td></tr>)}</tbody>
   </table>
  </div>
  <p>Conversions are approximate and may vary by maker and band width. Use this as a guide; confirm your size with the atelier before your order is agreed.</p>
 </div>;
}
