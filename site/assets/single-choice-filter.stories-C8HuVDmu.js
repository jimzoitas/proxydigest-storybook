import{j as i,r as m}from"./iframe-V06HJdK_.js";import{S as l,F as p}from"./single-choice-filter-_KgVBp9R.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-zCwDrei_.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DHjw7cos.js";import"./createLucideIcon-DPWUeVTS.js";import"./AccordionPanel-jnDnYdMh.js";import"./useControlled-BqTcfynJ.js";import"./useIsoLayoutEffect-t8Dv-PTp.js";import"./useRenderElement-BlP6vld-.js";import"./CompositeList-CyiqzRqj.js";import"./useCompositeListItem-D6F3lAW1.js";import"./useBaseUiId-BZcoGFV5.js";import"./reason-parts-DIkCOB6o.js";import"./useCollapsiblePanel-D-DvaFTS.js";import"./useTransitionStatus-BU44-aeI.js";import"./useAnimationFrame-CR9wg-Qk.js";import"./useOnMount-DZvbq-zy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-kkpHo-pI.js";import"./useValueAsRef-BlcKJec_.js";import"./useOpenChangeComplete-BnjwVmJV.js";import"./index-CWz8S3mx.js";import"./index-AWjvUj55.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-ERvNOMVz.js";import"./RadioIndicator-DROnn2Tb.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-BLPlgkgV.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BpjKQnTz.js";import"./useLabelableId-RAtCH8K4.js";import"./useValueChanged-B5GCCfOF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-4lo_kP6U.js";import"./useCompositeItem-CeH9A0gY.js";import"./FieldItemContext--ifgYxYP.js";import"./useAriaLabelledBy-XbavoG-8.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-Cfn9J6Oi.js";/* empty css                 */import"./check-CutJiDhM.js";import"./circle-5UTtmCem.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
