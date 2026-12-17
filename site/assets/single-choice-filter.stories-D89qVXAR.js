import{j as i,r as m}from"./iframe-Blf-cEp-.js";import{S as l,F as p}from"./single-choice-filter-YJvmu5Lq.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-B48Sdq0d.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Bl60HOGg.js";import"./createLucideIcon-5dgP6OuR.js";import"./AccordionPanel-B62s3AOo.js";import"./useControlled-gU60HVvW.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./useRenderElement-CQd3PZbv.js";import"./CompositeList-qLvBxTxf.js";import"./useCompositeListItem-ClDIF2rf.js";import"./useBaseUiId-BaWnTrzW.js";import"./reason-parts-CR61N-gO.js";import"./useCollapsiblePanel-BBVqvc9j.js";import"./useTransitionStatus-AkBvtA2m.js";import"./useAnimationFrame-q9AP3YRu.js";import"./useOnMount-C5xyuiY5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Cwm6XW9G.js";import"./useValueAsRef-DJk93XNf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CCJSIU5B.js";import"./RadioGroup-DUhqahHU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CX-2MhhT.js";import"./CompositeRoot-CBgwH3a3.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Cncw-KbL.js";import"./CompositeItem-pAx-B0T6.js";import"./useCompositeItem-DKPhjigw.js";import"./FieldItemContext-BvMQRiTZ.js";import"./useAriaLabelledBy-BMROKnTg.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C1qhQNW9.js";import"./radio-group-ButzM7Sg.js";/* empty css                 */import"./check-Cy6XBxTh.js";import"./circle-CZgXXxiy.js";import"./RadioIndicator-D-3oJKQE.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
