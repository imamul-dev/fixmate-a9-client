import './globals.css';
import './home.css';
import {Provider} from '../components/context';
import {Shell} from '../components/shell';
export const metadata={title:{default:'FixMate • Device & appliance repair',template:'%s | FixMate'},description:'Find local device and home appliance repairs and pay after completion.'};
export default function Layout({children}){return <html lang="en"><body><Provider><Shell>{children}</Shell></Provider></body></html>}
