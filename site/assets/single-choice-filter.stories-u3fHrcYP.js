import{j as i,r as m}from"./iframe-D8S5MNdX.js";import{S as l,F as p}from"./single-choice-filter-bIyXugsD.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-GIflh54a.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CdAELv-v.js";import"./createLucideIcon-oeGwHsPO.js";import"./AccordionPanel-CkRJS8H9.js";import"./useControlled-DhXX2jOB.js";import"./useIsoLayoutEffect-RMdjXVwl.js";import"./useRenderElement-COzqWbNh.js";import"./CompositeList-Bj2ds5jv.js";import"./useCompositeListItem-CeoZbpVz.js";import"./useBaseUiId-ClZODKae.js";import"./reason-parts--gFok32Y.js";import"./useCollapsiblePanel-B0MnGAH2.js";import"./useTransitionStatus-C27r3pOF.js";import"./useAnimationFrame-BnvT0hf7.js";import"./useOnMount-CT5XZGJl.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DlcYvJKd.js";import"./useValueAsRef-CiANEltO.js";import"./useOpenChangeComplete-BzubxjV0.js";import"./index-Dlpd8YPf.js";import"./index-C_FVbYJJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-7e9uAYrm.js";import"./RadioGroup-CkzGIuAQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-B97VHa9N.js";import"./CompositeRoot-d8mOe3wJ.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Cqj0TBgg.js";import"./CompositeItem-Dhd1J9kX.js";import"./useCompositeItem-CP6JJ-qY.js";import"./FieldItemContext-BLo5Pd_I.js";import"./useAriaLabelledBy-DFm5CXuj.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BEnagsRd.js";import"./radio-group-DVWCVgYw.js";/* empty css                 */import"./check-BZWUpiSR.js";import"./circle-BEXQlnU8.js";import"./RadioIndicator-CwOxze0h.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
