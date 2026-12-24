import{j as i,r as m}from"./iframe-DHcDB0YW.js";import{S as l,F as p}from"./single-choice-filter-DT-un631.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-C1Z-1E3e.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-uo6G8Z6v.js";import"./createLucideIcon-BasMycqt.js";import"./AccordionPanel-Dh0xs6pF.js";import"./useControlled-6eABcNym.js";import"./useIsoLayoutEffect-BXm1TZes.js";import"./useRenderElement-DOmKKNlb.js";import"./CompositeList-vPDhSii-.js";import"./useCompositeListItem-D15fZ_PL.js";import"./useBaseUiId-CYJ716ff.js";import"./reason-parts-CyKaMdPu.js";import"./useCollapsiblePanel-D5D9aIvp.js";import"./useTransitionStatus-MXwWujfm.js";import"./useAnimationFrame-C13GG-rO.js";import"./useOnMount-q0Dh6xEj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-2Sep51aK.js";import"./useValueAsRef-DHE9X3Xf.js";import"./useOpenChangeComplete-CTUAqlry.js";import"./index-B1RUuqpb.js";import"./index-B82iKqUg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DWp3Zw9Y.js";import"./RadioGroup-BUSCbgim.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Fs8pf88D.js";import"./CompositeRoot-CwzbecpY.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BsA0zXUG.js";import"./CompositeItem-r_QCvr6Q.js";import"./useCompositeItem-BgaZyrOg.js";import"./FieldItemContext-Bd4QFzy1.js";import"./useAriaLabelledBy-BPNsFBUa.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B_pZsCdI.js";import"./radio-group-DkpNuPHs.js";/* empty css                 */import"./check-BCEkTAdQ.js";import"./circle-BjG3NdNE.js";import"./RadioIndicator-Bx3t4agD.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
