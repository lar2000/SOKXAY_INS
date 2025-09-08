import React, { useEffect } from 'react';
import { Icon } from '@iconify/react';
import { Input, InputGroup, SelectPicker, DatePicker } from 'rsuite'

function Case() {
	useEffect(() => {
		const sections = document.querySelectorAll('#bsSpyContent > div');
		const navLinks = document.querySelectorAll('#bsSpyTarget > a');

		function activateNavLink(id) {
			navLinks.forEach((link) => {
				if (link && link.classList) {
					link.classList.remove('active');
				}
			});
			var target = document.querySelector(`nav a[href*='${id}']`);
			if (target) {
				target.classList.add('active');
			}
		}

		function isElementInViewport(el) {
			const rect = el.getBoundingClientRect();
			return (
				rect.top >= 0 &&
				rect.bottom <= (window.innerHeight || document.documentElement.clientHeight)
			);
		}

		function handleViewport() {
			let activeSection = null;
			for (let i = sections.length - 1; i >= 0; i--) {
				if (isElementInViewport(sections[i])) {
					activeSection = sections[i].getAttribute('id');
					activateNavLink(activeSection);
					break;
				}
			}

			let combinedHeight = 0;
			let sectionIndex = Array.from(sections).findIndex((section) => section.getAttribute('id') === activeSection);
			for (let i = sectionIndex; i < sections.length; i++) {
				combinedHeight += sections[i].offsetHeight;
			}
			if (combinedHeight <= window.innerHeight) {
				activateNavLink(activeSection);
			}
		}

		window.onscroll = handleViewport;
		// eslint-disable-next-line
	}, []);

	return (
		<>
			<h1 className="page-header">ອອກສັນຍາປະກັນຊີວິດ <small></small></h1>
			<hr className="mb-4" />

			<div className="row">
				<div style={{ width: '250px' }}>
					<nav className="navbar navbar-sticky d-none d-xl-block my-n4 py-4 h-100">
						<nav className="nav" id="bsSpyTarget">
							<a className="nav-link active" href="#personal" data-toggle="scroll-to">ຂໍ້ມູນຜູ້ຊື້ປະກັນຊີວິດ</a>
							<a className="nav-link" href="#document" data-toggle="scroll-to">ເອກະສານແນບ</a>
							<a className="nav-link" href="#recipients" data-toggle="scroll-to">ຜູ້ຮັບຜົນປະໂຫຍດ</a>
							<a className="nav-link" href="#option" data-toggle="scroll-to">ທາງເລືອກເຂົ້າຮ່ວມປະກັນຊີວິດ</a>
							<a className="nav-link" href="#payment" data-toggle="scroll-to">ຊ່ອງທາງການຊຳລະເງິນ</a>
							<a className="nav-link" href="#bookmark" data-toggle="scroll-to">ໝາຍເຫດ (Note)</a>
						</nav>
					</nav>
				</div>
				<div className="col-xl-9" id="bsSpyContent">
					<div className="accordion mx-n2 me-0" id="personal">
						<div className="accordion-item border-0">
							<div className="accordion-header" id="headingOne">
								<button className="accordion-button px-3 py-10px pointer-cursor rounded-0"
									type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne1">
									<h4 className="d-flex align-items-center">
										<Icon className="iconify fs-38px me-2 text-body text-opacity-75"
											icon="solar:user-id-bold-duotone" />ຂໍ້ມູນຜູ້ຊື້ປະກັນຊີວິດ
									</h4>
								</button>
							</div>
							<div id="collapseOne1" className="accordion-collapse  collapse show" data-bs-parent="#accordion">
								<div className="accordion-body">
									<div className="card my-n3 border-4 border-blue-400 mx-n4 rounded-top-0">
										<div className="row p-2 px-3">
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ຊື່ຜູ້ຊື້</label>
												<InputGroup className='border-blue'>
													<InputGroup.Addon>ທ້າວ</InputGroup.Addon>
													<Input disabled />
												</InputGroup>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ນາມສະກຸນ</label>
												<Input className='border-blue' disabled />
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ວດປ ເກີດ</label>
												<DatePicker block oneTap className='border border-blue rounded-3' disabled />
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ວັນທີອອກສັນຍາ</label>
												<DatePicker block oneTap className='border border-blue rounded-3'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ອາຍຸ</label>
												<Input className='border-blue'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ເລກບັດປະຈຳຕົວ</label>
												<InputGroup inside className='border-blue'>
													<InputGroup.Addon><i className='far fa-address-card'></i></InputGroup.Addon>
													<Input />
												</InputGroup>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ລົງວັນທີ(ວັນທີອອກບັດ)</label>
												<DatePicker block oneTap className='border border-blue rounded-3'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ສຳມະໂນຄົວເລກທີ</label>
												<Input className='border-blue'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ລົງວັນທີ(ວັນທີອອກປຶ້ມ)</label>
												<DatePicker block oneTap className='border border-blue rounded-3'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ເຮືອນເລກທີ</label>
												<Input className='border-blue'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ໜ່ວຍ</label>
												<Input className='border-blue'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ແຂວງ</label>
												<SelectPicker block className='border border-blue rounded-3'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ເມືອງ</label>
												<SelectPicker block className='border border-blue rounded-3'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ບ້ານ</label>
												<Input className='border-blue'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ເບີໂທລະສັບ</label>
												<Input className='border-blue'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ເບີມືຖື</label>
												<Input className='border-blue'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ອີເມວ໌</label>
												<Input className='border-blue'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ທະນະຄານ</label>
												<SelectPicker block className='border border-blue rounded-3'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ຊື່ບັນຊີ</label>
												<Input className='border-blue'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ເລກບັນຊີ</label>
												<Input className='border-blue'/>
											</div>
											<div className="col-sm-4 mb-2">
												<label className='form-label'>ວັນທີອອກສັນຍາ</label>
												<DatePicker block oneTap className='border border-blue rounded-3'/>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="accordion mx-n2 me-0" id="recipients">
						<div className="accordion-item border-0">
							<div className="accordion-header" id="headingOne">
								<button className="accordion-button px-3 py-10px pointer-cursor rounded-0"
									type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne2">
									<h4 className="d-flex align-items-center">
										<Icon className="iconify fs-38px me-2 text-body text-opacity-75"
											icon="solar:cloud-upload-bold-duotone" />ເອກະສານແນບ
									</h4>
								</button>
							</div>
							<div id="collapseOne2" className="accordion-collapse collapse show" data-bs-parent="#accordion">
								<div className="accordion-body">
									<div className="card my-n3 border-4 border-blue-400 mx-n4 rounded-top-0">
										<div className="list-group list-group-flush fw-bold">
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Name</div>
													<div className="text-body text-opacity-60">Sean Ngu</div>
												</div>
												<div className="w-100px">
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Username</div>
													<div className="text-body text-opacity-60">@seantheme</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Phone</div>
													<div className="text-body text-opacity-60">+1-202-555-0183</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Email address</div>
													<div className="text-body text-opacity-60">support@seantheme.com</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary disabled w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Password</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="accordion mx-n2 me-0" id="recipient">
						<div className="accordion-item border-0">
							<div className="accordion-header" id="headingOne">
								<button className="accordion-button px-3 py-10px pointer-cursor rounded-0"
									type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne3">
									<h4 className="d-flex align-items-center">
										<Icon className="iconify fs-38px me-2 text-body text-opacity-75"
											icon="solar:users-group-rounded-bold-duotone" />ຜູ້ຮັບຜົນປະໂຫຍດ
									</h4>
								</button>
							</div>
							<div id="collapseOne3" className="accordion-collapse collapse show" data-bs-parent="#accordion">
								<div className="accordion-body">
									<div className="card my-n3 border-4 border-blue-400 mx-n4 rounded-top-0">
										<div className="list-group list-group-flush fw-bold">
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Name</div>
													<div className="text-body text-opacity-60">Sean Ngu</div>
												</div>
												<div className="w-100px">
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Username</div>
													<div className="text-body text-opacity-60">@seantheme</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Phone</div>
													<div className="text-body text-opacity-60">+1-202-555-0183</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Email address</div>
													<div className="text-body text-opacity-60">support@seantheme.com</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary disabled w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Password</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="accordion mx-n2 me-0" id="option">
						<div className="accordion-item border-0">
							<div className="accordion-header" id="headingOne">
								<button className="accordion-button px-3 py-10px pointer-cursor rounded-0"
									type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne4">
									<h4 className="d-flex align-items-center">
										<Icon className="iconify fs-38px me-2 text-body text-opacity-75"
											icon="solar:user-id-bold-duotone" />ຂໍ້ມູນຜູ້ຊື້ປະກັນຊີວິດ
									</h4>
								</button>
							</div>
							<div id="collapseOne4" className="accordion-collapse collapse show" data-bs-parent="#accordion">
								<div className="accordion-body">
									<div className="card my-n3 border-4 border-blue-400 mx-n4 rounded-top-0">
										<div className="list-group list-group-flush fw-bold">
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Name</div>
													<div className="text-body text-opacity-60">Sean Ngu</div>
												</div>
												<div className="w-100px">
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Username</div>
													<div className="text-body text-opacity-60">@seantheme</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Phone</div>
													<div className="text-body text-opacity-60">+1-202-555-0183</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Email address</div>
													<div className="text-body text-opacity-60">support@seantheme.com</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary disabled w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Password</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="accordion mx-n2 me-0" id="payment">
						<div className="accordion-item border-0">
							<div className="accordion-header" id="headingOne">
								<button className="accordion-button px-3 py-10px pointer-cursor rounded-0"
									type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne5">
									<h4 className="d-flex align-items-center">
										<Icon className="iconify fs-38px me-2 text-body text-opacity-75"
											icon="solar:user-id-bold-duotone" />ຊ່ອງທາງການຊຳລະເງິນ
									</h4>
								</button>
							</div>
							<div id="collapseOne5" className="accordion-collapse collapse show" data-bs-parent="#accordion">
								<div className="accordion-body">
									<div className="card my-n3 border-4 border-blue-400 mx-n4 rounded-top-0">
										<div className="list-group list-group-flush fw-bold">
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Name</div>
													<div className="text-body text-opacity-60">Sean Ngu</div>
												</div>
												<div className="w-100px">
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Username</div>
													<div className="text-body text-opacity-60">@seantheme</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Phone</div>
													<div className="text-body text-opacity-60">+1-202-555-0183</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Email address</div>
													<div className="text-body text-opacity-60">support@seantheme.com</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary disabled w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Password</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="accordion mx-n2 me-0" id="bookmark">
						<div className="accordion-item border-0">
							<div className="accordion-header" id="headingOne">
								<button className="accordion-button px-3 py-10px pointer-cursor rounded-0"
									type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne6">
									<h4 className="d-flex align-items-center">
										<Icon className="iconify fs-38px me-2 text-body text-opacity-75"
											icon="solar:book-bookmark-bold-duotone" />ໝາຍເຫດ
									</h4>
								</button>
							</div>
							<div id="collapseOne6" className="accordion-collapse collapse show" data-bs-parent="#accordion">
								<div className="accordion-body">
									<div className="card my-n3 border-4 border-blue-400 mx-n4 rounded-top-0">
										<div className="list-group list-group-flush fw-bold">
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Name</div>
													<div className="text-body text-opacity-60">Sean Ngu</div>
												</div>
												<div className="w-100px">
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Username</div>
													<div className="text-body text-opacity-60">@seantheme</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Phone</div>
													<div className="text-body text-opacity-60">+1-202-555-0183</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Email address</div>
													<div className="text-body text-opacity-60">support@seantheme.com</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary disabled w-100px">Edit</a>
												</div>
											</div>
											<div className="list-group-item d-flex align-items-center">
												<div className="flex-fill">
													<div>Password</div>
												</div>
												<div>
													<a href="#modalEdit" data-bs-toggle="modal" className="btn btn-secondary w-100px">Edit</a>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="modal fade" id="modalEdit">
				<div className="modal-dialog">
					<div className="modal-content">
						<div className="modal-header">
							<h5 className="modal-title">Edit name</h5>
							<button type="button" className="btn-close" data-bs-dismiss="modal"></button>
						</div>
						<div className="modal-body">
							<div className="mb-3">
								<label className="form-label">Name</label>
								<div className="row">
									<div className="col-4">
										<input className="form-control" placeholder="First" defaultValue="Sean" />
									</div>
									<div className="col-4">
										<input className="form-control" placeholder="Middle" defaultValue="" />
									</div>
									<div className="col-4">
										<input className="form-control" placeholder="Last" defaultValue="Ngu" />
									</div>
								</div>
							</div>
							<div className="alert bg-body">
								<b>Please note:</b> If you change your name, you can't change it again for 60 days. Don't add any unusual capitalization, punctuation, characters or random words. <a href="#/" className="alert-link">Learn more.</a>
							</div>
							<div className="mb-3">
								<label className="form-label">Other Names</label>
								<div>
									<a href="#/" className="btn btn-secondary">
										<i className="fa fa-plus fa-fw"></i> Add other names </a>
								</div>
							</div>
						</div>
						<div className="modal-footer">
							<button type="button" className="btn btn-default" data-bs-dismiss="modal">Close</button>
							<button type="button" className="btn btn-theme">Save changes</button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default Case;