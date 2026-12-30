import{j as i,r as m}from"./iframe-B69oMrzx.js";import{S as l,F as p}from"./single-choice-filter-Bnxv2RYH.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DxfwQ0-9.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-qZqOVk1G.js";import"./createLucideIcon-Bff3bk32.js";import"./AccordionPanel-D-uHbrvM.js";import"./useControlled-BeNW-lKu.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./useRenderElement-uvKygCrS.js";import"./CompositeList-BajVZj_6.js";import"./useCompositeListItem-DUdxRL-f.js";import"./useBaseUiId-Bo7VP1IA.js";import"./reason-parts-B_hpkUhN.js";import"./useCollapsiblePanel-Bipxevmg.js";import"./useTransitionStatus-D1q0CDS-.js";import"./useAnimationFrame-Co37yyfz.js";import"./useOnMount-BWVFDxbU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-B20nLTnV.js";import"./useValueAsRef-riDCYBAW.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-08JcNsG2.js";import"./RadioGroup-Ur7BFWJw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DwMgINNK.js";import"./CompositeRoot-C7eoS35V.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BjzoifhI.js";import"./CompositeItem-BczjPxi0.js";import"./useCompositeItem-Hw4c6oXa.js";import"./FieldItemContext-MwY1FwPo.js";import"./useAriaLabelledBy-ROqKFxAr.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CLMU9x5I.js";import"./radio-group-B1zpKG7r.js";/* empty css                 */import"./check-CceFVmvx.js";import"./circle-DRjYP-38.js";import"./RadioIndicator-HTbyhlaV.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
