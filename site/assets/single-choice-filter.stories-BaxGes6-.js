import{j as i,r as m}from"./iframe-BLEXnZ4p.js";import{S as l,F as p}from"./single-choice-filter-B206xDtm.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-BLO21tr1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-BQkezuRz.js";import"./createLucideIcon-BcDaq1cy.js";import"./AccordionPanel-DigdsH4G.js";import"./useControlled-xuQ9tzpT.js";import"./useIsoLayoutEffect-Cs5u0Wjd.js";import"./useRenderElement-D2Vb2fDE.js";import"./CompositeList-BWqmD0eQ.js";import"./useCompositeListItem-BUn3hdZj.js";import"./useBaseUiId-8-qrmCK3.js";import"./reason-parts-CTB8kWYV.js";import"./useCollapsiblePanel-Cp5ftK1o.js";import"./useTransitionStatus-KbsvHnLf.js";import"./useAnimationFrame-9eLdIaUA.js";import"./useOnMount-DP-AgE6d.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-C6jTxYxE.js";import"./useValueAsRef-DIxLXpZL.js";import"./useOpenChangeComplete-CN9kEMpc.js";import"./index-Cxzh7Uxy.js";import"./index-BoNUMCKl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-BqyVzk3K.js";import"./RadioGroup-CIwJHbJH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Bup9c6iG.js";import"./CompositeRoot-CToO_Qq6.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DHbJEhKG.js";import"./CompositeItem-IFdYRKRg.js";import"./useCompositeItem-B6Gx4t8c.js";import"./FieldItemContext-CtgG0L9u.js";import"./useAriaLabelledBy-CgE47B3y.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-D6ezTF-O.js";import"./radio-group-D-benT8F.js";/* empty css                 */import"./check-C_gRs_Ly.js";import"./circle-f0on--UE.js";import"./RadioIndicator-Bd2VH76A.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
