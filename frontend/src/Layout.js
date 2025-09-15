import React from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import LoginComponent from "./components/Login/LoginComponent";
import VerifyComponent from "./components/Login/VerifytwoFA";
import Register from "./components/Register/Register";
import ForgotPassword from "./components/Login/ForgotPassword";
import HomeScreen from "./screens/Home/HomeScreen";
import UpdatePassword from "./components/Login/UpdatePassword";
import ProfileScreen from "./screens/Profile/ProfileScreen";
import DashboardScreen from "./screens/Dashboard/DashboardScreen";
import AdminProfileScreen from "./screens/Dashboard/ProfileScreen";
import UserListScreen from "./screens/Dashboard/UserListScreen";
import UserEditScreen from "./screens/UserEdit/UserEditScreen";
const Layout = () => {
  return (
    <>
      <Router>
        <Header />
        <Switch>
          <Route exact path="/farmer" component={Farmer} />
          <Route exact path="/consumer" component={Consumer} />
          <Route exact path="/supplier" component={Supplier} />
          <Route
            exact
            path="/farmers/sellMeterial"
            component={LoginComponent}
          />
          <Route exact path="/shipping" component={ShippingScreen} />
          <Route exact path="/payment" component={PaymentMethodScreen} />
          <Route exact path="/placeorder" component={PlaceOrder} />
          <Route exact path="/cart/:id?" component={Cart} />
          <Route path="/order/:id" component={OrderScreen} />
          <Route
            exact
            path="/admin/productlist"
            component={ProductListScreen}
          />
          <Route exact path="/admin/orderlist" component={OrderListScreen} />
          <Route
            exact
            path="/admin/supplierproducts"
            component={HarvestScreen}
          />
          <Route exact path="/admin/map" component={MapScreen} />
          <Route
            exact
            path="/admin/productlist/seed/:id/edit"
            component={SeedListEdit}
          />
          <Route
            exact
            path="/admin/productlist/machine/:id/edit"
            component={MachineListEdit}
          />
          <Route
            exact
            path="/admin/productlist/consumer/:id/edit"
            component={ConsumerListEdit}
          />
          <Route
            exact
            path="/supplierproducts/:id/review"
            component={FarmerProduct}
          />
          <Route
            exact
            path="/supplierproducts/:id/edit"
            component={SupplierProductEdit}
          />
          <Route
            exact
            path="/farmers/purchaseSeeds"
            component={Farmer_ProductSeed}
          />
          <Route
            exact
            path="/farmers/purchaseSeeds/:id"
            component={SeedProductScreen}
          />
          <Route
            exact
            path="/farmers/lendMachines"
            component={Farmer_LendScreen}
          />
          <Route
            exact
            path="/farmers/lendMachines/:id"
            component={LendMachineProduct}
          />
          <Route
            exact
            path="/consumer/:id"
            component={ConsumerProductDetailScreen}
          />
          <Route exact path="/" component={HomeScreen} />
          <Route exact path="/login" component={LoginComponent} />
          <Route exact path="/verify" component={VerifyComponent} />
          <Route exact path="/register" component={Register} />
          <Route exact path="/profile" component={ProfileScreen} />
          <Route exact path="/admin/userList" component={UserListScreen} />
          <Route exact path="/admin/dashboard" component={DashboardScreen} />
          <Route exact path="/admin/profile" component={AdminProfileScreen} />
          <Route exact path="/admin/user/:id/edit" component={UserEditScreen} />
          <Route exact path="/forgotPassword/" component={ForgotPassword} />
          <Route exact path="/UpdatePassword/:id" component={UpdatePassword} />
        </Switch>
        <Footer />
      </Router>
    </>
  );
};
export default Layout;
