import{j as i,r as m}from"./iframe-DgB6_TQn.js";import{S as l,F as p}from"./single-choice-filter-CdDtwn1m.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BGS6-JFA.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DwkO4O8b.js";import"./createLucideIcon-CtGtz6aO.js";import"./AccordionPanel-L_P6M1Q6.js";import"./useControlled-TRCF0x9O.js";import"./useIsoLayoutEffect-Dc0UGiSO.js";import"./useRenderElement-L_-yD4f7.js";import"./CompositeList-D4xYTYXZ.js";import"./useCompositeListItem-C_ZjTxPm.js";import"./useBaseUiId-3pqkkew4.js";import"./reason-parts-Cw7sl8gW.js";import"./useCollapsiblePanel-JzsVihvJ.js";import"./useTransitionStatus-CLHSlF_w.js";import"./useAnimationFrame-SQxk_Z1v.js";import"./useOnMount-BgM4xoak.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DppTVTR8.js";import"./useValueAsRef-3Oslc7er.js";import"./useOpenChangeComplete-BVDd5HP9.js";import"./index-DK8n_Vxq.js";import"./index-Pet-nxD3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CMZIgM82.js";import"./RadioGroup-CVMZ6uWL.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-jYYjCnrA.js";import"./CompositeRoot-3UTbR4DH.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-35IpxPxF.js";import"./CompositeItem-DHlMeld-.js";import"./useCompositeItem-DEuxNx7j.js";import"./FieldItemContext-5uBOJrSU.js";import"./useAriaLabelledBy-YbHoYUp4.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-X3I7t8G5.js";import"./radio-group-D0whJIlc.js";/* empty css                 */import"./check-0JizNWcx.js";import"./circle-hgjDkmk3.js";import"./RadioIndicator-fRLULWXX.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
