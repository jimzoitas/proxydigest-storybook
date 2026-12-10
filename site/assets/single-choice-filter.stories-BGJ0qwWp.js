import{j as i,r as m}from"./iframe-D52HIzNA.js";import{S as l,F as p}from"./single-choice-filter-BS1oOM4b.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BN1JRvRU.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-DmGc2whG.js";import"./createLucideIcon-5wMADCNS.js";import"./AccordionPanel-C4NfPDyQ.js";import"./useControlled-DspEBZEO.js";import"./useIsoLayoutEffect-A2kRieax.js";import"./useRenderElement-3P22fAui.js";import"./CompositeList-CgOzfJkF.js";import"./useCompositeListItem-DeeRpk8L.js";import"./useBaseUiId-BK4dNp5-.js";import"./reason-parts-BNGTHD7g.js";import"./useCollapsiblePanel-Dh7zeXz3.js";import"./useTransitionStatus-DcFHpfdx.js";import"./useAnimationFrame-CZqsNbwH.js";import"./useOnMount-rNbKPzy4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BpXq7kct.js";import"./useValueAsRef-DF-bMjg5.js";import"./useOpenChangeComplete-k0Aat7aG.js";import"./index-UBGslRZB.js";import"./index-C4sQyWl-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-SXOSi1lZ.js";import"./RadioIndicator-BFRRTP-F.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-Nw0pvLgF.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DslVTnxo.js";import"./useLabelableId-gVeLlRqS.js";import"./useValueChanged-BdHyllZK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-Debdgvdm.js";import"./useCompositeItem-Di-XLwvM.js";import"./FieldItemContext-CKp9YmDl.js";import"./useAriaLabelledBy-DNHKou3a.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-EESBhL7F.js";/* empty css                 */import"./check-Vv99jh2x.js";import"./circle-CqGwdZ1z.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
