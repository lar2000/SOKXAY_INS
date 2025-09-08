import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';

import App from '../App';

import Login from '../LogIn';
import ExtraError from '../pages/error-page';
import Home from '../pages/Home/home';
import AddAdmin from '../pages/admin/add-admin';
import SetAdmin from '../pages/admin/set-admin';

import ArrowPay from '../pages/arrow-pay/arrow-pay';
import Commission from '../pages/commission/commission';

import Case from '../pages/contract/case';
import CaseList from '../pages/contract/case-list';
import MoveContract from '../pages/contract/move-contract';

import FormClaim from '../pages/insurance-claim/claim-form';
import PaymentClaim from '../pages/insurance-claim/claim-payment';
import TrackingClaim from '../pages/insurance-claim/claim-tracking';
import SaveClaim from '../pages/insurance-claim/save-claim';

import NotificationLack from '../pages/notification/notification-lack';
import NotificationPay from '../pages/notification/notification-pay';
import NotificationBonus from '../pages/notificationBonus/notificationBonus';

import ListFee from '../pages/payment/list-fee';
import Premium from '../pages/payment/premium';

import BonusPay from '../pages/reports/bonus-pay';
import Claim from '../pages/reports/claim';
import CommissionAll from '../pages/reports/commission-all';
import ContrackClosed from '../pages/reports/contract-closed';
import ContrackLacks from '../pages/reports/contract-lacks';
import ContrackStatus from '../pages/reports/contract-status';
import SaleAll from '../pages/reports/sale-all';
import SaleCase from '../pages/reports/sale-case';
import SalePerMonth from '../pages/reports/sale-permonth';

import Agent from '../pages/setting/agent/agent';
import Bank from '../pages/setting/bank';
import Office from '../pages/setting/office';
import OpenClose from '../pages/setting/open-close';
import PlanList from '../pages/setting/plan/plan-list';
import Plan from '../pages/setting/plan/plan';
import ProDist from '../pages/setting/province&&district/pro&&dist';
import Replacement from '../pages/setting/replacement/replacement';
import Section from '../pages/setting/section';

const AppRoute = [
	{
		path: '*',
		element: <App />,
		children: [
			{
				path: '',
				element: <Navigate to='/login' />
			},
			{
				path: 'login',
				element: <Login />,
			},
			{
				path: 'home',
				element: <Home />,
			},
			{
				path: 'admin/*',
				element: <Outlet />,
				children: [
					{ path: 'add-admin', element: <AddAdmin /> },
					{ path: 'set-admin', element: <SetAdmin /> },
					{ path: '*', element: <ExtraError /> }
				]
			},
			{
				path: 'arrow-pay',
				element: <ArrowPay />
			},
			{
				path: 'commission',
				element: <Commission />
			},
			{
				path: 'contract/*',
				element: <Outlet />,
				children: [
					{ path: 'list-case', element: <CaseList /> },
					{ path: 'case', element: <Case /> },
					{ path: 'move-contract', element: <MoveContract /> },
					{ path: '*', element: <ExtraError /> }
				]
			},
			{
				path: 'insurance-claim/*',
				element: <Outlet />,
				children: [
					{ path: 'claim-form', element: <FormClaim /> },
					{ path: 'claim-payment', element: <PaymentClaim /> },
					{ path: 'claim-tracking', element: <TrackingClaim /> },
					{ path: 'save-claim', element: <SaveClaim /> },
					{ path: '*', element: <ExtraError /> }
				]
			},
			{
				path: 'notification/*',
				element: <Outlet />,
				children: [
					{ path: 'notification-lack', element: <NotificationLack /> },
					{ path: 'notification-pay', element: <NotificationPay /> },
					{ path: '*', element: <ExtraError /> }
				]
			},
			{
				path: 'notificationbonus',
				element: <NotificationBonus />
			},
			{
				path: 'payment/*',
				element: <Outlet />,
				children: [
					{ path: 'premium', element: <Premium /> },
					{ path: 'list-fee', element: <ListFee /> },
					{ path: '*', element: <ExtraError /> }
				]
			},
			{
				path: 'reports/*',
				element: <Outlet />,
				children: [
					{ path: 'sale-case', element: <SaleCase /> },
					{ path: 'sale-all', element: <SaleAll /> },
					{ path: 'bonus-pay', element: <BonusPay /> },
					{ path: 'claim', element: <Claim /> },
					{ path: 'commission-all', element: <CommissionAll /> },
					{ path: 'contract-closed', element: <ContrackClosed /> },
					{ path: 'contract-lacks', element: <ContrackLacks /> },
					{ path: 'contract-status', element: <ContrackStatus /> },
					{ path: 'sale-permonth', element: <SalePerMonth /> },
					{ path: '*', element: <ExtraError /> }
				]
			},
			{
				path: 'setting/*',
				element: <Outlet />,
				children: [
					{ path: 'agent', element: <Agent /> },
					{ path: 'bank', element: <Bank /> },
					{ path: 'office', element: <Office /> },
					{ path: 'open-close', element: <OpenClose /> },
					{ path: 'plan-list', element: <PlanList /> },
					{ path: 'plan', element: <Plan /> },
					{ path: 'pro&&dist', element: <ProDist /> },
					{ path: 'replacement', element: <Replacement /> },
					{ path: 'section', element: <Section /> },
					{ path: '*', element: <ExtraError /> }
				]
			},
			{ path: '*', element: <ExtraError /> }
		]
	}
];


export default AppRoute;