import{j as i,r as m}from"./iframe-8giiUca0.js";import{S as l,F as p}from"./single-choice-filter-C1dJn-MR.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-qhlHBNao.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Dwd1B8Rc.js";import"./createLucideIcon-DLX_PaVS.js";import"./AccordionPanel-CKJjLnwO.js";import"./useControlled-CtGa3i2K.js";import"./useIsoLayoutEffect-CNHB_QkI.js";import"./useRenderElement-D871uJlz.js";import"./CompositeList-C2hBMqaR.js";import"./useCompositeListItem-DPiI0iq-.js";import"./useBaseUiId-DEDWg-gg.js";import"./reason-parts-DwrMxe_0.js";import"./useCollapsiblePanel-Cnq9JftQ.js";import"./useTransitionStatus-D-9MVNkT.js";import"./useAnimationFrame-BN2mE4s4.js";import"./useOnMount-f8jPDTbI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CiOKA0Ow.js";import"./useValueAsRef-Bh5pCAVJ.js";import"./useOpenChangeComplete-Sb7yyW82.js";import"./index-BfjHTeGT.js";import"./index-DYdBnIKW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Dltlc5pp.js";import"./RadioGroup-DI47kmdG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BBk-Elnk.js";import"./CompositeRoot-oD-XcoZp.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CTx26Nb_.js";import"./CompositeItem-B_8F5kQJ.js";import"./useCompositeItem-H6AzSSrN.js";import"./FieldItemContext-D0iirzkX.js";import"./useAriaLabelledBy-IwRxENkG.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B_kPolvw.js";import"./radio-group-4yPFfSWr.js";/* empty css                 */import"./check-B7nA2GIN.js";import"./circle-BYzuN2pf.js";import"./RadioIndicator-CoAP5rs_.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
