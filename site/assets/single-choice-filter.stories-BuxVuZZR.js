import{j as i,r as m}from"./iframe-D3pIidsu.js";import{S as l,F as p}from"./single-choice-filter-egL0-iN4.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BCqwsIgu.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CaJvMKbt.js";import"./createLucideIcon-I5Bt1XBP.js";import"./AccordionPanel-BSHQp4Ap.js";import"./useControlled-b7R0k2is.js";import"./useIsoLayoutEffect-Df5ZU16Z.js";import"./useRenderElement-BvM6FtnP.js";import"./CompositeList-Cs43YqIk.js";import"./useCompositeListItem-DEC_uWyG.js";import"./useBaseUiId-DJFmhM5g.js";import"./reason-parts-ChcS7rda.js";import"./useCollapsiblePanel-CFLrSpcz.js";import"./useTransitionStatus-D_bPRChf.js";import"./useAnimationFrame-0aJsgPJ2.js";import"./useOnMount-B-Y30Gqm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-tlnq5QSv.js";import"./useValueAsRef-KBKeBDVy.js";import"./useOpenChangeComplete-DXbFiLUa.js";import"./index-BTRuPAwt.js";import"./index-C47OQs3e.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-C5blknwS.js";import"./RadioIndicator-nPWBS3gY.js";import"./composite-DrRmP47D.js";import"./CompositeRoot-CatK-Qid.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CK7Y1UEa.js";import"./useLabelableId-DBMpliK5.js";import"./useValueChanged-ChjeA-Va.js";import"./visuallyHidden-BsIGJQ4u.js";import"./CompositeItem-4XIdPNvQ.js";import"./useCompositeItem-sLD0Sts_.js";import"./FieldItemContext-Bn8-JAdd.js";import"./useAriaLabelledBy-D44Koz5G.js";import"./serializeValue-B8e3iXO-.js";import"./radio-group-a-wZZQBl.js";/* empty css                 */import"./check-C8trVWtI.js";import"./circle-Dzz7AP57.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const me={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},a={},o={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:"{}",...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
