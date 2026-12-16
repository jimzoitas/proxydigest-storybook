import{j as i,r as m}from"./iframe-DjsGA563.js";import{S as l,F as p}from"./single-choice-filter-0n_XbXCM.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-nwjIzfCx.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BUSecpYm.js";import"./createLucideIcon-Z8D7NMCU.js";import"./AccordionPanel-CKEXfljq.js";import"./useControlled-BkeNkVx6.js";import"./useIsoLayoutEffect-Bw1BmBn_.js";import"./useRenderElement-CdVmce1l.js";import"./CompositeList-Dre1brFA.js";import"./useCompositeListItem-w6E10Tjv.js";import"./useBaseUiId-B-ujyHsJ.js";import"./reason-parts-ClmrBGL2.js";import"./useCollapsiblePanel-wkIZt1oB.js";import"./useTransitionStatus-VcGj0kkd.js";import"./useAnimationFrame-DvfagH1N.js";import"./useOnMount-C-5MPYQ6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DK4S4qgE.js";import"./useValueAsRef-Bf0fLaIa.js";import"./useOpenChangeComplete-BcRulpTu.js";import"./index-BfQ_kvhK.js";import"./index-DXwroJVp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BT7KrKch.js";import"./RadioGroup-Bw2Ohlgu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-BkEjYoK_.js";import"./CompositeRoot-9uAguudk.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-BErQ_L8M.js";import"./CompositeItem-DfGGRebH.js";import"./useCompositeItem-CJVUwZOz.js";import"./FieldItemContext-pcFHF6-c.js";import"./useAriaLabelledBy-u3GF8m4u.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B2pNf4dw.js";import"./radio-group-DKt5QZLx.js";/* empty css                 */import"./check-ZxMu8DzH.js";import"./circle-Dm_RFHAD.js";import"./RadioIndicator-CyN1eXvF.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
