import{j as i,r as m}from"./iframe-RWLuQ0a3.js";import{S as l,F as p}from"./single-choice-filter-BUSz-mgD.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-NkoqZSo2.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-B5J7DHtD.js";import"./createLucideIcon-D8Rx1YoL.js";import"./AccordionPanel-D9-xHe1W.js";import"./useControlled-Cj9oefif.js";import"./useIsoLayoutEffect-CyikaVzG.js";import"./useRenderElement-D4yMunA_.js";import"./CompositeList-BLlwvJvc.js";import"./useCompositeListItem-B0ggrWfF.js";import"./useBaseUiId-DaUpx7IG.js";import"./reason-parts-zY6kwNI0.js";import"./useCollapsiblePanel-Ck3Vm6jX.js";import"./useTransitionStatus-BXeJyxnv.js";import"./useAnimationFrame-GGA6eLII.js";import"./useOnMount-4UcIsMnh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-C7OGoksD.js";import"./useValueAsRef-CIn9AVQq.js";import"./useOpenChangeComplete-BZc_Q-hf.js";import"./index-DCoMgvT_.js";import"./index-2-WZalbS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BS8EdsUW.js";import"./RadioGroup-CPbOaAUQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Dy9xqa5N.js";import"./CompositeRoot-D0qEm3uC.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DMf1X8QK.js";import"./CompositeItem-BnXu7dgz.js";import"./useCompositeItem-CokHWqK0.js";import"./FieldItemContext-CZaci39Z.js";import"./useAriaLabelledBy-Axy264Ak.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BEz-nwWe.js";import"./radio-group-D8KkIOdu.js";/* empty css                 */import"./check-vfaEXLfJ.js";import"./circle-DfJ2af94.js";import"./RadioIndicator-Bz-6B3gd.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
