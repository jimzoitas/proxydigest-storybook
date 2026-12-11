import{j as i,r as m}from"./iframe-net_T0jR.js";import{S as l,F as p}from"./single-choice-filter-eFnsRiPO.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-DCUE_VoL.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-ClK835mS.js";import"./createLucideIcon-ySfb_Ts9.js";import"./AccordionPanel-I0t6ya0M.js";import"./useControlled-CLUYpoxv.js";import"./useIsoLayoutEffect-D9kI9QX9.js";import"./useRenderElement-BKpEJYHh.js";import"./CompositeList-ClIB_A0M.js";import"./useCompositeListItem-Cui5tORp.js";import"./useBaseUiId-aLskPbeq.js";import"./reason-parts-CffzR5Pa.js";import"./useCollapsiblePanel-BVk6F5k5.js";import"./useTransitionStatus-BdGDmEmg.js";import"./useAnimationFrame-DAcPO0BP.js";import"./useOnMount-NjcTu8LR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DUF6Uu4t.js";import"./useValueAsRef-BJVYUQQy.js";import"./useOpenChangeComplete-CpDm3r58.js";import"./index-wTPs26Fs.js";import"./index-H0eOenwH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-uGD5l5DG.js";import"./RadioIndicator-BKbUu5y_.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-CIXdiATg.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BfVZfbn1.js";import"./useSetFieldFocused-ETtpDEMq.js";import"./useValueChanged-Dk5VUn_I.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-BV7tCVKV.js";import"./useCompositeItem-B77HlHUm.js";import"./FieldItemContext-BR-ASwcp.js";import"./useAriaLabelledBy-CjSwjutT.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-BiGHTfbP.js";/* empty css                 */import"./check-BzPaAghc.js";import"./circle-B4fbaDMu.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
