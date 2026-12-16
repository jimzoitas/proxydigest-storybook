import{j as i,r as m}from"./iframe-LvhQ-Ljz.js";import{S as l,F as p}from"./single-choice-filter-w7dVJ07f.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DscEMWV0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DnZEeDmU.js";import"./createLucideIcon-C_HGOirT.js";import"./AccordionPanel-DWrQKCWB.js";import"./useControlled-BkIqgEsf.js";import"./useIsoLayoutEffect-CdD0lDKr.js";import"./useRenderElement-DWUvH-Wq.js";import"./CompositeList-Dm_fYSD7.js";import"./useCompositeListItem-wY00cq67.js";import"./useBaseUiId-BjE6VLrH.js";import"./reason-parts-DjyAcbdF.js";import"./useCollapsiblePanel-w9oBGVKv.js";import"./useTransitionStatus-DXd6SBNQ.js";import"./useAnimationFrame-Dxj_AVRJ.js";import"./useOnMount-Dbjru2o-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Csaq6gQA.js";import"./useValueAsRef-CkF8og6z.js";import"./useOpenChangeComplete-33QetNxe.js";import"./index-BVSZ3BIk.js";import"./index-BmX17Zaj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CdWcE-8X.js";import"./RadioGroup-X2_DQPCC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CRl26_sa.js";import"./CompositeRoot-D7werb2D.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DLF9lphr.js";import"./CompositeItem-I-ZfeAY5.js";import"./useCompositeItem-DDJU5xcc.js";import"./FieldItemContext-jcC1LbDN.js";import"./useAriaLabelledBy-BC4tj-L_.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BBBvr8R_.js";import"./radio-group-Bczkcoai.js";/* empty css                 */import"./check-CfCEo9-4.js";import"./circle-BWsFRpyC.js";import"./RadioIndicator-Dsg6IvG4.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
