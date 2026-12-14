import{j as i,r as m}from"./iframe-0dJlRYZZ.js";import{S as l,F as p}from"./single-choice-filter-Bj5hIroP.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CFMFZO_t.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-yLPGzqYm.js";import"./createLucideIcon-CVjIjz0e.js";import"./AccordionPanel-ChMa3sdF.js";import"./useControlled-DYIX7e2R.js";import"./useIsoLayoutEffect-BUmkl9W7.js";import"./useRenderElement-CtfoaApe.js";import"./CompositeList-B9lrq-Xe.js";import"./useCompositeListItem-DE2ZZf3i.js";import"./useBaseUiId-w07AeG6P.js";import"./reason-parts-Crp4-T2R.js";import"./useCollapsiblePanel-C1_1QWow.js";import"./useTransitionStatus-CnMSzv5o.js";import"./useAnimationFrame-CmnxM63w.js";import"./useOnMount-C0VX5Oeu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-9B4iuANR.js";import"./useValueAsRef-BSZ2Tzyv.js";import"./useOpenChangeComplete-CorKjXWM.js";import"./index-DS8CI1yP.js";import"./index-D8-ZDdEu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BrDcSRri.js";import"./RadioGroup-ByOM1Bgi.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-u7vmTETK.js";import"./CompositeRoot-BM94GgMN.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BLqdx_EC.js";import"./CompositeItem-txel0U66.js";import"./useCompositeItem-Bs2zReLs.js";import"./FieldItemContext-B9YKtMzt.js";import"./useAriaLabelledBy-C_nGaUyB.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CcyQFOIq.js";import"./radio-group-9GaKUcP-.js";/* empty css                 */import"./check-CpS6JdUW.js";import"./circle-ChveJsXK.js";import"./RadioIndicator-Crv-upLN.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
