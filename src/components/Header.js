import { signOut } from "firebase/auth";
import { auth } from "../utills/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { addUser, removeUser } from "../utills/userSlice";
import { LOGO, SUPPORTED_LANGUAGES, User_AVATAR } from "../utills/constants";
import { toggleGptSearchView } from "../utills/gptSlice";
import { changeLanguage } from "../utills/configSlice";




const Header = () =>{
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const user=useSelector(store => store.user);
    const showGptSearch = useSelector((store) => store.gpt.showGptSearch)

    const handleSignOut =() =>{
    signOut(auth).then(() => {
        navigate("/")
  // Sign-out successful.
    }).catch((error) => {
        navigate("/error");
  
    });
    }
      useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                const {uid, email, displayName, photoURL} = user;
                dispatch(addUser({uid: uid, email:email, displayName: displayName, photoURL: photoURL}));
                navigate("/browse")

            } else {
                dispatch(removeUser());
                navigate("/")

            }
        });

        //unsubscribe then component unmounts
        return () => unsubscribe();
    }, [])


    const handleGPTSearchClick = () =>{
        dispatch(toggleGptSearchView())

    }
     const handleLanguageChange =(e)=>{
        dispatch(changeLanguage(e.target.value))

     }

    return (
    <div className="absolute top-0 left-0 w-full px-8 py-2 bg-gradient-to-b from-black z-10 flex flex-col md:flex-row justify-between items-center ">
        <img 
        className="w-44 mx-auto md:mx-0"
        src={LOGO} alt="Logo"/>

        {user && (
            <div className=" flex item-center space-x-3 "> 

            {showGptSearch && <select className="p-2 m-2 bg-gray-900 text-white" onChange={handleLanguageChange}>
                {SUPPORTED_LANGUAGES.map(lang => <option key={lang.identifier} value={lang.identifier}>{lang.name}</option> )}
            </select>}

            <button onClick={handleGPTSearchClick}
            className="py-2 px-4 m-2  bg-purple-800 text-white rounded-lg">
                {showGptSearch? "Homepage" : "GPT Search"}
                </button>
            <img 
            className="hidden md:block w-12 h-12 rounded "
            alt="usericon" src={User_AVATAR} />
            <button onClick={handleSignOut} className="font-bold text-white hover:underline">(Sign Out)</button>
        </div>
        )}
    </div>
    );

}

export default Header;