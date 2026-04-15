import UserProfile from '../components/UserProfile'
export default function Dashboard(){
    return(
        <>
        <div>
            <UserProfile username="PRASAD" age={21} isAdmin={true}/>
        </div>
        </>
    )
}