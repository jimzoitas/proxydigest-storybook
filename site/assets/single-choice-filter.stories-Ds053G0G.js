import{j as i,r as m}from"./iframe-BQpxr49o.js";import{S as l,F as p}from"./single-choice-filter-BJw3RRZ8.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-MKAvRUIC.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-HaoehwcV.js";import"./createLucideIcon-D7Q7P5ft.js";import"./AccordionPanel-DmA_sUCP.js";import"./useControlled-Co9AQ_W0.js";import"./useIsoLayoutEffect-DbnHXNhx.js";import"./useRenderElement-CR1FRuun.js";import"./CompositeList-DB3xtgkU.js";import"./useCompositeListItem-B2Ac4bbM.js";import"./useBaseUiId-DtZt8nCm.js";import"./reason-parts-Cuv2eeAY.js";import"./useCollapsiblePanel-DrSk5BLW.js";import"./useTransitionStatus-DMV_xxWb.js";import"./useAnimationFrame-Bwn8G4cP.js";import"./useOnMount-BEHiY3pJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DOKH_fmL.js";import"./useValueAsRef-BZac4THa.js";import"./useOpenChangeComplete-BbNaFqvI.js";import"./index-GPjCnkd9.js";import"./index-BUIe47ws.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BrlNOgvD.js";import"./RadioGroup-DRm-TsBy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-RfECY3Pq.js";import"./CompositeRoot-CimzoWux.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-C53xaM4t.js";import"./CompositeItem-B0vQ3Fq9.js";import"./useCompositeItem-CoJlqlPT.js";import"./FieldItemContext-BSBjJJ_-.js";import"./useAriaLabelledBy-C893wFRC.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BkoXI2aI.js";import"./radio-group-DJJjiNvI.js";/* empty css                 */import"./check-C8kuf57x.js";import"./circle-DjI1CwIG.js";import"./RadioIndicator-D5BZrKky.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
