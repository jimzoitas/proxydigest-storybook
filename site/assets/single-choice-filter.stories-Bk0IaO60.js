import{j as i,r as m}from"./iframe-Ya_vcUmk.js";import{S as l,F as p}from"./single-choice-filter-BK7PUCFv.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DMVjEbJE.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BYftz_Z2.js";import"./createLucideIcon-CWjHGvYt.js";import"./AccordionPanel-qE5QF5gp.js";import"./useControlled-gj7gPGmG.js";import"./useIsoLayoutEffect--R5XHbDZ.js";import"./useRenderElement-C-I9Z3tt.js";import"./CompositeList-DgrlcO6l.js";import"./useCompositeListItem-71jBQTDg.js";import"./useBaseUiId-DGLyPiXd.js";import"./reason-parts-DOEiWc_O.js";import"./useCollapsiblePanel-DJ5IrF78.js";import"./useTransitionStatus-DfuGUkj1.js";import"./useAnimationFrame-ndeDWlh5.js";import"./useOnMount-UicvDORD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DM3I7ecW.js";import"./useValueAsRef-DeD2djN5.js";import"./useOpenChangeComplete-D7RLND33.js";import"./index-DjOr2QdZ.js";import"./index-Dgvhklnp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Dv6u1Fp5.js";import"./RadioGroup-BcDObsKy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CYfzegrP.js";import"./CompositeRoot-B1Lpz-oY.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CPrT62Ys.js";import"./CompositeItem-D9USyQVt.js";import"./useCompositeItem-Dx9gw4CE.js";import"./FieldItemContext-CDPzj2z0.js";import"./useAriaLabelledBy-C5Xy74BC.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C7Se2VIl.js";import"./radio-group-CtIqX92g.js";/* empty css                 */import"./check-BKUvds_7.js";import"./circle-CrWJkHjR.js";import"./RadioIndicator-DXeW4Fyi.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
