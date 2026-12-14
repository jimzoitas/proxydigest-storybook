import{j as i,r as m}from"./iframe-jve9Pu0q.js";import{S as l,F as p}from"./single-choice-filter-BI9cS9J9.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CV3xQVvU.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CymaWh6P.js";import"./createLucideIcon-Cj2Mynct.js";import"./AccordionPanel-BWLxJKoX.js";import"./useControlled-4nOObUje.js";import"./useIsoLayoutEffect-BC9DXgka.js";import"./useRenderElement-BHqAHJjv.js";import"./CompositeList-M0WaDVyz.js";import"./useCompositeListItem-CcuCRzAL.js";import"./useBaseUiId-BJYiMLHG.js";import"./reason-parts-Do_YNQBx.js";import"./useCollapsiblePanel-Cg0UkgWK.js";import"./useTransitionStatus-CiOv9yrS.js";import"./useAnimationFrame-vrLphIRF.js";import"./useOnMount-BoXfpqZb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-Dhkz-kFp.js";import"./useValueAsRef-DAVg6rp-.js";import"./useOpenChangeComplete-FENgqsuh.js";import"./index-BYSaBFPD.js";import"./index-CyBWtUNN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-CwYGBINW.js";import"./RadioGroup-D61glZmY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CTAWoeSY.js";import"./CompositeRoot-gJsnyeSI.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-Dudq5Cuf.js";import"./CompositeItem-DoyBz_SY.js";import"./useCompositeItem-BjjpTrEm.js";import"./FieldItemContext-Ck_kJcbS.js";import"./useAriaLabelledBy-BFpOd7wH.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Dc5u8lvz.js";import"./radio-group-DfbRe6-i.js";/* empty css                 */import"./check-3yK5wlgK.js";import"./circle-DNEcjeBR.js";import"./RadioIndicator-hHVBFRkW.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
