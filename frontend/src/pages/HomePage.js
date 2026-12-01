/**
 * home page
 *
 * @module HomePage
 */

import Header from '../components/Header.js'
import Dashboard from '../components/Dashboard.js';
import { Widget } from '../components/Dashboard.js';
import BudgetWheel from '../components/BudgetWheel.js';
import { dummyUser, useAuth } from '../context/Context.js';
import { BudgetEditOptions, InviteListEditOptions } from '../components/WidgetEditOptions.js';
import InviteList from '../components/InviteList.js';
import Playlist from '../components/Playlist.js';
import StaffSchedule from '../components/StaffSchedule.js';
import SeatingChart from '../components/SeatingChart.js';

/**
 * Component to render the home page
 *
 * @component
 * @returns {React.ReactElement} Renders the header and dashboard
 */
export default function HomePage() {
    const { user } = useAuth();

    const dashboardDimensions = { height: "3600px", width: "1600px"};
    const budgetDimensions = { height: 600, width: 300 };
    const rsvpTableDimensions = { height: 600, width: 900 };
    const playlistDimensions = { height: 600, width: 300 };
    const seatingDimensions = { height: 900, width: 900 };
    const staffScheduleDimensions = { height: 600, width: 1500 };
    const countdownDimensions = { height: 600, width: 300 };
    const venuesDimensions = { height: 600, width: 300 };
    const vendorsDimensions = { height: 600, width: 300 };

    console.log(user);
    return (
        <>
            <Header/>
            <h1>Home</h1>
            <Dashboard dimensions={dashboardDimensions}>
            <Widget
                title="budget"
                content={<BudgetWheel total={user?.budget ?? dummyUser.budget} spent={user?.spent ?? dummyUser.spent} />}
                EditOptions={BudgetEditOptions}
                dimensions={budgetDimensions}
            />
            <Widget
                title="invite list"
                content={<InviteList invites={user?.invites ?? dummyUser.invites}/>}
                EditOptions={InviteListEditOptions}
                dimensions={rsvpTableDimensions}
            />
            <Widget
                title="playlist"
                dimensions={playlistDimensions}
                content={<Playlist/>}
            />
            <Widget
                title="seating arrangement"
                dimensions={seatingDimensions}
                content={<SeatingChart/>}
            />
            <Widget
                title="staff schedule"
                dimensions={staffScheduleDimensions}
                content={<StaffSchedule/>}
            />
            <Widget
                title="count down until wedding day"
                dimensions={countdownDimensions}
            />
            <Widget
                title="venues"
                dimensions={venuesDimensions}
            />
            <Widget
                title="vendors"
                dimensions={vendorsDimensions}
            />
            </Dashboard>
        </>
    );
}