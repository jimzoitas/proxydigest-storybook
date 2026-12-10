import{j as i,r as m}from"./iframe-B8jzEEzP.js";import{S as l,F as p}from"./single-choice-filter-TATPwMSW.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BLyJ-hc-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BCpVicWm.js";import"./createLucideIcon-Br48GKQ4.js";import"./AccordionPanel-BHjOBIbk.js";import"./useControlled-D01nmwDE.js";import"./useIsoLayoutEffect-DP8rCvI3.js";import"./useRenderElement-QMcY6A5A.js";import"./CompositeList-CC5xgwMX.js";import"./useCompositeListItem-ApTPOavE.js";import"./useBaseUiId-vfe6kHmP.js";import"./reason-parts-C9JTGsHr.js";import"./useCollapsiblePanel-BTK5H0Pv.js";import"./useTransitionStatus-DmmDBWVP.js";import"./useAnimationFrame-B8YxL7sD.js";import"./useOnMount-DvFn4yYb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-By9DTCiv.js";import"./useValueAsRef-DgNcL15k.js";import"./useOpenChangeComplete-D2qjDoOM.js";import"./index-CejId_kJ.js";import"./index-CIWUis4P.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CIQIUuJy.js";import"./RadioIndicator-B53Vf24t.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-Cozq_1Ay.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CBrjYQSS.js";import"./useLabelableId-CVv-B8ol.js";import"./useValueChanged-h-cXGPMK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-DNsowLmF.js";import"./useCompositeItem-DINZyCEj.js";import"./FieldItemContext-B9M8e_xb.js";import"./useAriaLabelledBy-CTbDEXe6.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-1-fpGB8a.js";/* empty css                 */import"./check-D-qomAHU.js";import"./circle-DZAEcXu5.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
