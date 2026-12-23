import{j as i,r as m}from"./iframe-CI-6tmy7.js";import{S as l,F as p}from"./single-choice-filter-CaFVMcrp.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Bg3h_rlr.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DpFfu3K9.js";import"./createLucideIcon-BfWibGJW.js";import"./AccordionPanel-D6-NtWhC.js";import"./useControlled-D8Qkz5UH.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./useRenderElement-D4bmD4Hq.js";import"./CompositeList-B0Df2tzC.js";import"./useCompositeListItem-DYtC15y3.js";import"./useBaseUiId-JGpKzFHW.js";import"./reason-parts-P3LH08wZ.js";import"./useCollapsiblePanel-Dw_4BySG.js";import"./useTransitionStatus-Dy8URyuQ.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useOnMount-8F79bJUE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BOmxoF2O.js";import"./useValueAsRef-DEe__0RY.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Ryu_4Gie.js";import"./RadioGroup-2JfnaMQt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CuTDfQn7.js";import"./CompositeRoot-CcxKlKNl.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-B1Q7bkIg.js";import"./CompositeItem-h3FmX2NK.js";import"./useCompositeItem-xQLt2c7v.js";import"./FieldItemContext-DG209z5_.js";import"./useAriaLabelledBy-B6x8wcdS.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DiHdu5Cc.js";import"./radio-group-BkHEbkN8.js";/* empty css                 */import"./check-D4i1A0sP.js";import"./circle-CpHrBbnC.js";import"./RadioIndicator-jDzEI0Oq.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
