import{j as i,r as m}from"./iframe-dabBkAVH.js";import{S as l,F as p}from"./single-choice-filter-CWqeRPCe.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D5LNX_0y.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-C0l0B-7Z.js";import"./createLucideIcon-X_Lnu825.js";import"./AccordionPanel-BiDZKIoY.js";import"./useControlled-Cjb8joPd.js";import"./useIsoLayoutEffect-DgfjVeCV.js";import"./useRenderElement-rc2JF_xQ.js";import"./CompositeList-BHWmwjDF.js";import"./useCompositeListItem-DwrxHhPt.js";import"./useBaseUiId-DJyKjdf_.js";import"./reason-parts-CCIHeiG3.js";import"./useCollapsiblePanel-CIvMhbca.js";import"./useTransitionStatus-DQB0EswQ.js";import"./useAnimationFrame-B_NLnW7h.js";import"./useOnMount-C-SbQmne.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-JezD2cwt.js";import"./useValueAsRef-DJPPZLDl.js";import"./useOpenChangeComplete-C0tDuRvw.js";import"./index-zawmmBQJ.js";import"./index--355l5Eh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CMdBFZvI.js";import"./RadioGroup-KTe6LnFl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-FJxEYvCV.js";import"./CompositeRoot-GTguCKa6.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CLyMbx6z.js";import"./CompositeItem-DWpvO9Wy.js";import"./useCompositeItem-BmL-RBbG.js";import"./FieldItemContext-DflVuUl-.js";import"./useAriaLabelledBy-D-VDDD0M.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DkgwSQeh.js";import"./radio-group-J-498BQj.js";/* empty css                 */import"./check-BHKTtaxE.js";import"./circle-BWb0TPGf.js";import"./RadioIndicator-CFTNntE2.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
