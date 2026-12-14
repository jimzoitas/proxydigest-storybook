import{j as i,r as m}from"./iframe-Cp_sHRq3.js";import{S as l,F as p}from"./single-choice-filter-B1dWvNbM.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-20Lpbwp5.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-d3xmwFG8.js";import"./createLucideIcon-DLHfsfLR.js";import"./AccordionPanel-Wok3qlps.js";import"./useControlled-BNdYV6BB.js";import"./useIsoLayoutEffect-BrSAgmqV.js";import"./useRenderElement-BLf1H7vI.js";import"./CompositeList-BqjA8Yy1.js";import"./useCompositeListItem-BUHTgY36.js";import"./useBaseUiId-I7iAphPN.js";import"./reason-parts-OyOrnHTE.js";import"./useCollapsiblePanel-BkAtqeRU.js";import"./useTransitionStatus-CwLH58ti.js";import"./useAnimationFrame-Bvg3N5kf.js";import"./useOnMount-Co2MH6RN.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CDglJLiK.js";import"./useValueAsRef-BI9jorix.js";import"./useOpenChangeComplete-D-P_4xD7.js";import"./index-DzAoa-A8.js";import"./index-BEIb6dEt.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BJyDTRDn.js";import"./RadioGroup-R3KmS_6I.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DQcTkZW7.js";import"./CompositeRoot-DtRvVTzK.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BVLYhRB5.js";import"./CompositeItem-DPwCSbZz.js";import"./useCompositeItem-CdQvvfoC.js";import"./FieldItemContext-D_d7av8M.js";import"./useAriaLabelledBy-BCN6d9Ct.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-c_6qHEap.js";import"./radio-group-DbNtuUzc.js";/* empty css                 */import"./check-BWd6wJCs.js";import"./circle-Bnhhx7VP.js";import"./RadioIndicator-BMsZi25Y.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
