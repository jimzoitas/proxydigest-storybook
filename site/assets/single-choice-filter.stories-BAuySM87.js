import{j as i,r as m}from"./iframe-CiOPTJ9N.js";import{S as l,F as p}from"./single-choice-filter-Bvq6pHrF.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-C9JB6ryD.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CkK83lwo.js";import"./createLucideIcon-ojCb-Uvu.js";import"./AccordionPanel-BVKeDG6Y.js";import"./useControlled-CnrpnwCz.js";import"./useIsoLayoutEffect-CI2ppurR.js";import"./useRenderElement-4ppdMBZS.js";import"./CompositeList-CPlMh-nE.js";import"./useCompositeListItem-BDHB3BNR.js";import"./useBaseUiId-DdAjsaWa.js";import"./reason-parts-OgvL0qy-.js";import"./useCollapsiblePanel-Dwx0pErT.js";import"./useTransitionStatus-i8vROly5.js";import"./useAnimationFrame-D7SiRsDd.js";import"./useOnMount-Bb0TY2a1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-mjuLVLGk.js";import"./useValueAsRef-BALTNBwG.js";import"./useOpenChangeComplete-m3Xc4xOa.js";import"./index-B6PlyuTu.js";import"./index-C_lpPNCz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-xb0H-oM_.js";import"./RadioGroup-BCHytfN1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DUJbyfxH.js";import"./CompositeRoot-DkmpY9mb.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-36r8GnfH.js";import"./CompositeItem-FeTsa7p5.js";import"./useCompositeItem-CEZSCZYF.js";import"./FieldItemContext-2L5LJY3l.js";import"./useAriaLabelledBy-Dlqao322.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C09HQ9i2.js";import"./radio-group-CqrPFwYY.js";/* empty css                 */import"./check-BkgrxgKh.js";import"./circle-CHefVye0.js";import"./RadioIndicator-BAUF_qPy.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
