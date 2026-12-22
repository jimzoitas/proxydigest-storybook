import{j as i,r as m}from"./iframe-Dxr7CVIE.js";import{S as l,F as p}from"./single-choice-filter-HU0KfloP.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DDYhghuF.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Dq-eTG48.js";import"./createLucideIcon-Cwx1vhk1.js";import"./AccordionPanel-IaKa2Oo_.js";import"./useControlled-DHT2m9Qa.js";import"./useIsoLayoutEffect-CUi-MD0V.js";import"./useRenderElement-DvoHItal.js";import"./CompositeList-COE-lpMG.js";import"./useCompositeListItem-DTKjuBRj.js";import"./useBaseUiId-DYi_bsYB.js";import"./reason-parts-BFoQs12W.js";import"./useCollapsiblePanel-C3qLhwPq.js";import"./useTransitionStatus-3ZiMSfgv.js";import"./useAnimationFrame-BVHBBlDP.js";import"./useOnMount-jO5yLTcY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-C7URB-Lg.js";import"./useValueAsRef-ogD5FjGB.js";import"./useOpenChangeComplete-BozKz8Hs.js";import"./index-BOLwkZTI.js";import"./index-CJ9iHKvi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-L8v5M9ol.js";import"./RadioGroup-CrCn-dAB.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DuejbcXQ.js";import"./CompositeRoot-IQ4jcMtB.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-hiIylarO.js";import"./CompositeItem-CcOd_FRn.js";import"./useCompositeItem-DnSQXZVp.js";import"./FieldItemContext-CJqVt6P8.js";import"./useAriaLabelledBy-Dr9XTi-6.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CY08bFCS.js";import"./radio-group-CxM0AKGG.js";/* empty css                 */import"./check-55kQhKNh.js";import"./circle-BbWYH8At.js";import"./RadioIndicator-IovCL8b2.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
