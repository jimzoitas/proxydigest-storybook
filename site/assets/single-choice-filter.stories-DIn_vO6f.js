import{j as i,r as m}from"./iframe-5IYIHtNU.js";import{S as l,F as p}from"./single-choice-filter-D2_ibyHj.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-KEpKoIu1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CyRV678C.js";import"./createLucideIcon-t7kCE7r_.js";import"./AccordionPanel-DF2QygT8.js";import"./useControlled-CmBIKPYi.js";import"./useIsoLayoutEffect-CX8mjKUd.js";import"./useRenderElement-C-dllOPF.js";import"./CompositeList-DH-t8RDt.js";import"./useCompositeListItem-Cktf4lbL.js";import"./useBaseUiId-Bv8Qdtrh.js";import"./reason-parts-EkVY7cXm.js";import"./useCollapsiblePanel-C8JlJBoT.js";import"./useTransitionStatus-CV_rUu7j.js";import"./useAnimationFrame-QpD_WMCt.js";import"./useOnMount-BTNjBBHR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-eEcWc5Tu.js";import"./useValueAsRef-7m00vDeO.js";import"./useOpenChangeComplete-D9EMEy8Y.js";import"./index-BXbg8b4M.js";import"./index-Vpo3tMQB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DOJY57Jv.js";import"./RadioIndicator-B2njBd7y.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-jc7tf-UM.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CxSFyTcA.js";import"./useLabelableId-DcmhS0IQ.js";import"./useValueChanged-DMSoerqt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-DXFSwgwY.js";import"./useCompositeItem-DGcGcDxX.js";import"./FieldItemContext-Bbzjq86Q.js";import"./useAriaLabelledBy-Abc5YzrV.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-bKWLpb9e.js";/* empty css                 */import"./check-CaXQ6y1x.js";import"./circle-zvHmp1GL.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Owner","RestoredSelection"];export{a as Owner,o as RestoredSelection,pe as __namedExportsOrder,me as default};
