import { Link } from "react-router";
import { expensesListData } from "../../../core/json/expensesListData";
import { DatePicker, Slider } from "antd";
import { paymentMode, paymentStatus } from "../../../core/common/selectOption";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import PredefinedDatePicker from "../../../core/common/datePicker";
import SearchInput from "../../../core/common/dataTable/dataTableSearch";
import { useState } from "react";
import Datatable from "../../../core/common/dataTable/index";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { all_routes } from "../../router/all_routes";

const Expenses = () => {
  const data = expensesListData;
  const columns = [
    {
      title: "ID",
      dataIndex: "ID",
      render: (text: string) => <Link to="#">{text}</Link>,
      sorter: (a: any, b: any) => a.ID.length - b.ID.length,
    },
    {
      title: "Date",
      dataIndex: "Date",
      sorter: (a: any, b: any) => a.Date.length - b.Date.length,
    },
    {
      title: "Reference Number",
      dataIndex: "Reference_Number",
      sorter: (a: any, b: any) =>
        a.Reference_Number.length - b.Reference_Number.length,
    },
    {
      title: "Description",
      dataIndex: "Description",
      sorter: (a: any, b: any) => a.Description.length - b.Description.length,
    },
    {
      title: "Attachment",
      dataIndex: "Attachment",
      render: () => (
        <Link
          to="#"
          className="btn p-1 bg-light text-dark d-inline-flex align-item-center justify-content-center"
        >
          <i className="isax isax-document-text5 fs-12" />
        </Link>
      ),
      sorter: (a: any, b: any) => a.Attachment.length - b.Attachment.length,
    },
    {
      title: "Amount",
      dataIndex: "Amount",
      render: (text: string) => <p className="text-dark">{text}</p>,
      sorter: (a: any, b: any) => a.Amount.length - b.Amount.length,
    },
    {
      title: "Payment Mode",
      dataIndex: "Payment_Mode",
      render: (text: string) => <p className="text-dark">{text}</p>,
      sorter: (a: any, b: any) => a.Payment_Mode.length - b.Payment_Mode.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: (text: string) => (
        <span
          className={`badge ${
            text === "Paid"
              ? " badge-soft-success"
              : text === "Cancelled"
              ? "badge-soft-danger"
              : "badge-soft-warning"
          } d-inline-flex align-items-center`}
        >
          {text}{" "}
          <i
            className={`isax ${
              text === "Paid"
                ? "isax-tick-circle"
                : text === "Cancelled"
                ? "isax-close-circle"
                : "isax-timer"
            } ms-1`}
          />
        </span>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "",
      render: () => (
        <div className="action-item">
          <Link to="#" data-bs-toggle="dropdown">
            <i className="isax isax-more" />
          </Link>
          <ul className="dropdown-menu">
            <li>
              <Link
                to="#"
                className="dropdown-item d-flex align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#details_expense"
              >
                <i className="isax isax-eye me-2" />
                View
              </Link>
            </li>
            <li>
              <Link
                to="#"
                className="dropdown-item d-flex d-flex align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#edit_expence"
              >
                <i className="isax isax-edit me-2" />
                Edit
              </Link>
            </li>
            <li>
              <Link
                to="#"
                className="dropdown-item d-flex align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#delete_modal"
              >
                <i className="isax isax-trash me-2" />
                Delete
              </Link>
            </li>
            <li>
              <Link to="#" className="dropdown-item d-flex align-items-center">
                <i className="isax isax-document-download4 me-2" />
                Download
              </Link>
            </li>
          </ul>
        </div>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
  ];
  const getModalContainer = () => {
    const modalElement = document.getElementById("modal-datepicker");
    return modalElement ? modalElement : document.body; // Fallback to document.body if modalElement is null
  };

  const [searchText, setSearchText] = useState<string>("");

  const handleSearch = (value: string) => {
    setSearchText(value);
  };
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container */}
        <div className="content content-two">
          {/* Page Header */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Expense</h6>
            </div>
            <div className="my-xl-auto d-flex align-items-center gap-2">
              <div className="dropdown">
                <Link
                  to="#"
                  className="btn btn-outline-white d-inline-flex align-items-center"
                  data-bs-toggle="dropdown"
                >
                  <i className="isax isax-export-1 me-1" />
                  Export
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="#">
                      Download as PDF
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="#">
                      Download as Excel
                    </Link>
                  </li>
                </ul>
              </div>
              <Link
                to="#"
                className="btn btn-primary d-flex align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#add_expence"
              >
                <i className="isax isax-add-circle5 me-1" />
                New Expense
              </Link>
            </div>
          </div>
          {/* End Page Header */}

          <>
            {/* Start Table Search */}
            <div className="mb-3">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                <div className="d-flex align-items-center flex-wrap gap-2">
                  <div className="table-search d-flex align-items-center mb-0">
                    <div className="search-input">
                      <Link to="#" className="btn-searchset">
                        <i className="isax isax-search-normal fs-12" />
                      </Link>
                      <SearchInput value={searchText} onChange={handleSearch} />
                    </div>
                  </div>
                  <Link
                    className="btn btn-outline-white fw-normal d-inline-flex align-items-center"
                    to="#"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#customcanvas"
                  >
                    <i className="isax isax-filter me-1" />
                    Filter
                  </Link>
                </div>
                <div className="d-flex align-items-center flex-wrap gap-2">
                  <div className="dropdown me-2">
                    <Link
                      to="#"
                      className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center fw-medium"
                      data-bs-toggle="dropdown"
                    >
                      <i className="isax isax-sort me-1" />
                      Sort By : <span className="fw-normal ms-1">Latest</span>
                    </Link>
                    <ul className="dropdown-menu  dropdown-menu-end">
                      <li>
                        <Link to="#" className="dropdown-item">
                          Latest
                        </Link>
                      </li>
                      <li>
                        <Link to="#" className="dropdown-item">
                          Oldest
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="dropdown">
                    <Link
                      to="#"
                      className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
                      data-bs-toggle="dropdown"
                      data-bs-auto-close="outside"
                    >
                      <i className="isax isax-grid-3 me-1" />
                      Column
                    </Link>
                    <ul className="dropdown-menu  dropdown-menu">
                      <li>
                        <label className="dropdown-item d-flex align-items-center form-switch">
                          <i className="fa-solid fa-grip-vertical me-3 text-default" />
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                            defaultChecked
                          />
                          <span>ID</span>
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item d-flex align-items-center form-switch">
                          <i className="fa-solid fa-grip-vertical me-3 text-default" />
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                            defaultChecked
                          />
                          <span>Date</span>
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item d-flex align-items-center form-switch">
                          <i className="fa-solid fa-grip-vertical me-3 text-default" />
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                            defaultChecked
                          />
                          <span>Reference Number</span>
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item d-flex align-items-center form-switch">
                          <i className="fa-solid fa-grip-vertical me-3 text-default" />
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                            defaultChecked
                          />
                          <span>Description</span>
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item d-flex align-items-center form-switch">
                          <i className="fa-solid fa-grip-vertical me-3 text-default" />
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                            defaultChecked
                          />
                          <span>Attachment</span>
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item d-flex align-items-center form-switch">
                          <i className="fa-solid fa-grip-vertical me-3 text-default" />
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <span>Amount</span>
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item d-flex align-items-center form-switch">
                          <i className="fa-solid fa-grip-vertical me-3 text-default" />
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <span>Payment Mode</span>
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item d-flex align-items-center form-switch">
                          <i className="fa-solid fa-grip-vertical me-3 text-default" />
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <span>Status</span>
                        </label>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              {/* Filter Info */}
              <div className="align-items-center gap-2 flex-wrap filter-info mt-3">
                <h6 className="fs-13 fw-semibold">Filters</h6>
                <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                  <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                    1
                  </span>
                  Status Selected
                  <span className="ms-1 tag-close">
                    <i className="fa-solid fa-x fs-10" />
                  </span>
                </span>
                <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                  <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                    1
                  </span>
                  $10,000 - $25,500
                  <span className="ms-1 tag-close">
                    <i className="fa-solid fa-x fs-10" />
                  </span>
                </span>
                <Link
                  to="#"
                  className="link-danger fw-medium text-decoration-underline ms-md-1"
                >
                  Clear All
                </Link>
              </div>
              {/* /Filter Info */}
            </div>
            {/* End Table Search */}
          </>

          {/* Start Table List */}
          <div className="table-responsive">
            <Datatable
              columns={columns}
              dataSource={data}
              Selection={true}
              searchText={searchText}
            />
          </div>
          {/* end Table List */}
        </div>
        {/* container */}
        {/* Start Footer*/}
        <div className="footer d-sm-flex align-items-center justify-content-between bg-white py-2 px-4 border-top">
          <p className="text-dark mb-0">
            © 2025{" "}
            <Link to="#" className="link-primary">
              Kanakku
            </Link>
            , All Rights Reserved
          </p>
          <p className="text-dark">Version : 1.3.8</p>
        </div>
        {/* End Footer */}
      </div>
      {/* ========================
			End Page Content
		========================= */}
      {/* Start Filter */}
      <div
        className="offcanvas offcanvas-offset offcanvas-end"
        tabIndex={-1}
        id="customcanvas"
      >
        <div className="offcanvas-header d-block pb-0">
          <div className="border-bottom d-flex align-items-center justify-content-between pb-3">
            <h6 className="offcanvas-title">Filter</h6>
            <button
              type="button"
              className="btn-close btn-close-modal custom-btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            >
              <i className="fa-solid fa-x" />
            </button>
          </div>
        </div>
        <div className="offcanvas-body pt-3">
          <form action="#">
            <div className="mb-3">
              <label className="form-label">Amount</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <div className="filter-range">
                    <Slider range  min={0} max={1000} defaultValue={[200, 800]}  />
                    <p>
                      Range :{" "}
                      <span className="text-gray-9">Range : $200 - $5695</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Payment Mode</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <ul className="mb-3">
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <i className="fa-solid fa-circle fs-6 text-success me-1" />
                        Cash
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-warning me-1" />
                        Cheque
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-danger me-1" />
                        Paypal
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-purple me-1" />
                        Bank Transfer
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-purple me-1" />
                        Stripe
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="dateRangePicker" className="form-label">
                Date Range
              </label>
              <div className="input-group position-relative form-control rounded-end">
                <PredefinedDatePicker />
                <span className="input-icon-addon fs-16 text-gray-9">
                  <i className="isax isax-calendar-2" />
                </span>
              </div>
            </div>
            <div>
              <label className="form-label">Status</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <ul className="mb-3">
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-success me-1" />
                        Active
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-danger me-1" />
                        Inactive
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="offcanvas-footer">
              <div className="row g-2">
                <div className="col-6">
                  <Link to="#" className="btn btn-outline-white w-100">
                    Reset
                  </Link>
                </div>
                <div className="col-6">
                  <button
                    data-bs-dismiss="offcanvas"
                    className="btn btn-primary w-100"
                    id="filter-submit"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
      {/* End Filter */}
      {/* start Add Modal  */}
      <div id="add_expence" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add New Expense</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <form>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Expense ID <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Reference Number</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Amount <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Expense Date <span className="text-danger">*</span>
                      </label>
                      <div className="input-group position-relative mb-3">
                        <DatePicker
                          className="form-control datetimepicker"
                          format={{
                            format: "DD-MM-YYYY",
                            type: "mask",
                          }}
                          getPopupContainer={getModalContainer}
                          placeholder="DD-MM-YYYY"
                          suffixIcon={null}
                        />
                        <span className="input-icon-addon fs-16 text-gray-9">
                          <i className="isax isax-calendar-2" />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Payment Mode <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={paymentMode}
                        className="select"
                        defaultValue={paymentMode[0]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Payment Status <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={paymentStatus}
                        className="select"
                        defaultValue={paymentStatus[0]}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Description</label>
                      <textarea className="form-control" defaultValue={""} />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Attachment</label>
                      <div className="row-gap-3 bg-light w-100 rounded p-3">
                        <div className="d-flex align-items-center justify-content-center me-2 flex-shrink-0">
                          <i className="isax isax-folder-open fs-16  text-primary" />
                        </div>
                        <div className="profile-upload text-center">
                          <div className="profile-uploader d-flex align-items-center justify-content-center">
                            <div className="drag-upload-btn me-2 text-dark bg-light border-0 fw-normal fs-14">
                              Drop your files here or{" "}
                              <span className="text-primary border-bottom border-primary">
                                browse
                              </span>
                              <input
                                type="file"
                                className="form-control image-sign"
                                multiple
                              />
                            </div>
                          </div>
                          <p className="fs-13">Maximum size : 50 MB</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer d-flex align-items-center justify-content-between gap-1">
                <button
                  type="button"
                  className="btn btn-outline-white"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button type="button" className="btn btn-primary">
                  Create{" "}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* end Add Modal */}
      {/* start Edit Modal  */}
      <div id="edit_expence" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Expense</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <form>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Expense ID <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="EXP00025"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Reference Number</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="PO-202402-012"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Amount <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="$10,000"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Expense Date <span className="text-danger">*</span>
                      </label>
                      <div className="input-group position-relative mb-3">
                        <DatePicker
                          className="form-control datetimepicker"
                          format={{
                            format: "DD-MM-YYYY",
                            type: "mask",
                          }}
                          getPopupContainer={getModalContainer}
                          placeholder="DD-MM-YYYY"
                          suffixIcon={null}
                        />
                        <span className="input-icon-addon fs-16 text-gray-9">
                          <i className="isax isax-calendar-2" />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Payment Mode <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={paymentMode}
                        className="select"
                        defaultValue={paymentMode[1]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Payment Status <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={paymentStatus}
                        className="select"
                        defaultValue={paymentStatus[1]}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Description</label>
                      <textarea
                        className="form-control"
                        defaultValue={"Payment for raw materials"}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Attachment</label>
                      <div className="row-gap-3 bg-light w-100 rounded p-3">
                        <div className="d-flex align-items-center justify-content-center me-2 flex-shrink-0">
                          <i className="isax isax-folder-open fs-16  text-primary" />
                        </div>
                        <div className="profile-upload text-center">
                          <div className="profile-uploader d-flex align-items-center justify-content-center">
                            <div className="drag-upload-btn me-2 text-dark bg-light border-0 fw-normal fs-14">
                              Drop your files here or{" "}
                              <span className="text-primary border-bottom border-primary">
                                browse
                              </span>
                              <input
                                type="file"
                                className="form-control image-sign"
                                multiple
                              />
                            </div>
                          </div>
                          <p className="fs-13">Maximum size : 50 MB</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="border d-flex justify-content-between align-items-center rounded p-3">
                      <div className="d-flex align-items-center">
                        <ImageWithBasePath
                          src="assets/img/icons/file.png"
                          className="me-2"
                          alt=""
                        />
                        <div>
                          <p className="text-dark mb-1 text-gray-9 fw-medium">
                            Attachment
                          </p>
                          <p className="fs-13">15.45 KB</p>
                        </div>
                      </div>
                      <span className="avatar avatar-sm rounded-circle text-dark bg-light">
                        <i className="isax isax-trash" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer d-flex align-items-center justify-content-between gap-1">
                <button
                  type="button"
                  className="btn btn-outline-white"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Changes{" "}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* End Edit Modal */}
      {/* Start Detail Modal  */}
      <div id="details_expense" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Expense Details</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <form>
              <div className="modal-body">
                <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                  <div>
                    <p className="fw-semibold text-dark mb-0">Expense ID</p>
                    <p>EXP00025</p>
                  </div>
                  <div>
                    <p className="fw-semibold text-dark mb-0">
                      Reference Number
                    </p>
                    <p>PO-202402-012</p>
                  </div>
                  <div>
                    <p className="fw-semibold text-dark mb-0">Expense Date</p>
                    <p>22 Feb 2025</p>
                  </div>
                </div>
                <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                  <div>
                    <p className="fw-semibold text-dark mb-0">Amount</p>
                    <p>$10,000</p>
                  </div>
                  <div>
                    <p className="fw-semibold text-dark mb-0">Payment Mode</p>
                    <p>Cash</p>
                  </div>
                  <div>
                    <p className="fw-semibold text-dark mb-0">Payment Status</p>
                    <p>Paid</p>
                  </div>
                </div>
                <div className="mb-3">
                  <p className="fw-semibold text-dark mb-0">Description</p>
                  <p>Payment for raw materials</p>
                </div>
                <div className="border d-flex justify-content-between align-items-center rounded p-3">
                  <div className="d-flex align-items-center">
                    <ImageWithBasePath
                      src="assets/img/icons/file.png"
                      className="me-2"
                      alt=""
                    />
                    <div>
                      <p className="text-dark mb-1">Attachment</p>
                      <p className="fs-13">15.45 KB</p>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* End Detail Modal */}
      {/* Start Delete Modal  */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete Expense</h6>
              <p className="mb-3">Are you sure, you want to delete expense?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.expenses} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Delete Modal  */}
    </>
  );
};

export default Expenses;
