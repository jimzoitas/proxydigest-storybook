import{j as i,r as m}from"./iframe-B0dnxg95.js";import{S as l,F as p}from"./single-choice-filter-CtpVG3et.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BDkXDd8G.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DbDlU3jG.js";import"./createLucideIcon-CrsPa8Pl.js";import"./AccordionPanel-BjbJ9_Y3.js";import"./useControlled-BkDTURGa.js";import"./useIsoLayoutEffect-DmjrvSrn.js";import"./useRenderElement-Bb3Qg_j3.js";import"./CompositeList-DzEyCuXR.js";import"./useCompositeListItem-BpJYoiyY.js";import"./useBaseUiId-DjidA0ov.js";import"./reason-parts-BC1bOfl3.js";import"./useCollapsiblePanel-CyOkNLMK.js";import"./useTransitionStatus-DMaEG2l5.js";import"./useAnimationFrame-Cog-6ru2.js";import"./useOnMount-CcKmkGRr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CNDi_50O.js";import"./useValueAsRef-bldhe-WH.js";import"./useOpenChangeComplete-T9K1huqN.js";import"./index-x5Qij0tS.js";import"./index-7SUBgLoJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Djyzxebc.js";import"./RadioGroup-BnMiRXOV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-B5BLrtm6.js";import"./CompositeRoot-BjAGm52x.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-Jsf1sgwQ.js";import"./CompositeItem-BNgKaujO.js";import"./useCompositeItem-fjdeDl9a.js";import"./FieldItemContext-8MDr_VTZ.js";import"./useAriaLabelledBy-CLIOWfDI.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B6lujmvI.js";import"./radio-group-CXBkKdPm.js";/* empty css                 */import"./check-BreZ7MHZ.js";import"./circle-srM6xOP8.js";import"./RadioIndicator-zIbdI58_.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
