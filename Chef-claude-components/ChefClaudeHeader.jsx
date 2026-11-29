import chefLogo from "../images/chef.svg";

export default function Header(){
    return(
        <header className="chef-header">
            <div className="chef-logo-box">
                <img className="chef-logo" src={chefLogo} alt="chef logo" />
            </div>
            <h2 className="chef-title inter">Chef Claude</h2>
        </header>
    )
}
