import IconsInsideCircle from '../components/IconsInsideCircle'
const PageNavBar = () =>{
    return <div className="pageNavBarDiv flex items-center gap-2 py-0.5 bg-red-400">
        <IconsInsideCircle/>
        <h2 className='text-lg font-medium'>Profile</h2>
    </div>
}
export default PageNavBar;