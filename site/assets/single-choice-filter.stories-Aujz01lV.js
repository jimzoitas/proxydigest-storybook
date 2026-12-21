import{j as i,r as m}from"./iframe-BljgErXe.js";import{S as l,F as p}from"./single-choice-filter-CAwxrSMu.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BM4ZkCpN.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-IwH_yOCk.js";import"./createLucideIcon-_Y3dXDYw.js";import"./AccordionPanel-D8DgxaWJ.js";import"./useControlled-BIz0Uo1u.js";import"./useIsoLayoutEffect-SDfA5RFh.js";import"./useRenderElement-Dn5xL1n0.js";import"./CompositeList-1VNKkXwE.js";import"./useCompositeListItem-F1j6LP_v.js";import"./useBaseUiId-oDVhQ6R-.js";import"./reason-parts-Dh5QZP53.js";import"./useCollapsiblePanel-Cj2iVqAW.js";import"./useTransitionStatus-cf5iI7CY.js";import"./useAnimationFrame-CfElf1XU.js";import"./useOnMount-MLAoHHzd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-cNe1pqXy.js";import"./useValueAsRef-CsMSaZDi.js";import"./useOpenChangeComplete-Colmwv6X.js";import"./index-B__5Tu47.js";import"./index-DY_SXQ3i.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-cA-lhAxu.js";import"./RadioGroup-B-gK5xgh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CfvVk19F.js";import"./CompositeRoot-BgANjots.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-CN6Vp0XL.js";import"./CompositeItem-JCdbab6O.js";import"./useCompositeItem-tr3e6OW3.js";import"./FieldItemContext-BXmax1kH.js";import"./useAriaLabelledBy-wR6fhFWl.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CiGSsfEr.js";import"./radio-group-DQvamnAs.js";/* empty css                 */import"./check-CcMishvw.js";import"./circle-C1pz8AJ5.js";import"./RadioIndicator-kW63pTAG.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
