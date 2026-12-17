import{j as i,r as m}from"./iframe-D6pewhp1.js";import{S as l,F as p}from"./single-choice-filter-DUDmrCpD.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Padc2aIh.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-Da0h6baC.js";import"./createLucideIcon-BLzo1Hym.js";import"./AccordionPanel-EtrbS5M5.js";import"./useControlled-BTknb7xz.js";import"./useIsoLayoutEffect-Dfv8Abo3.js";import"./useRenderElement-BOkd_san.js";import"./CompositeList-D5-uJeQ0.js";import"./useCompositeListItem-B5CFc4jo.js";import"./useBaseUiId-_w7Gpp03.js";import"./reason-parts-NMiWu9N9.js";import"./useCollapsiblePanel-C51iS19E.js";import"./useTransitionStatus-BXGxE9SN.js";import"./useAnimationFrame-CMkhCmMp.js";import"./useOnMount-BInOW9NF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BxmVOsqb.js";import"./useValueAsRef-CB4powU5.js";import"./useOpenChangeComplete-CgIEjE1p.js";import"./index-XmN2S7Aq.js";import"./index-CPaHu1Xz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BSnY28uM.js";import"./RadioGroup-CkEPB9ds.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DPBVORiL.js";import"./CompositeRoot-BelYtE0B.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Cbu1m0pI.js";import"./CompositeItem-B3OVUDFY.js";import"./useCompositeItem-BTPb8Bq9.js";import"./FieldItemContext-BbcHC2Dl.js";import"./useAriaLabelledBy-DF58pSL6.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-ByDUdxQu.js";import"./radio-group-DA-FcSVA.js";/* empty css                 */import"./check-BUPkCWjp.js";import"./circle-DkyqjPZu.js";import"./RadioIndicator-D2rnVGu_.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
