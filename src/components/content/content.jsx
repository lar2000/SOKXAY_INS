import React from 'react';
import { Outlet } from 'react-router-dom';
import { AppSettings } from '../../config/app-settings';

function Content() {
	return (
		<AppSettings.Consumer>
			{({appContentClass}) => (
				<div className={'app-content px-3'+ appContentClass}>
					<Outlet />
				</div>
			)
		}
		</AppSettings.Consumer>
	)
}

export default Content;
