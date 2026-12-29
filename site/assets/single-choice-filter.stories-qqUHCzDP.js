import{j as i,r as m}from"./iframe-CNVk05ev.js";import{S as l,F as p}from"./single-choice-filter-B_5-r1fE.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CD8SiJw8.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-mw3CESGI.js";import"./createLucideIcon-CymEKIZ2.js";import"./AccordionPanel-Dc88BYiM.js";import"./useControlled-CXT6rpPu.js";import"./useIsoLayoutEffect-DncXQ2c0.js";import"./useRenderElement-C3oiV3Lt.js";import"./CompositeList-D5PPpe1G.js";import"./useCompositeListItem-QmL-aKgT.js";import"./useBaseUiId-BdZS57dr.js";import"./reason-parts-DCvkCt1e.js";import"./useCollapsiblePanel-BcsqtSEi.js";import"./useTransitionStatus-B-Br6Ix3.js";import"./useAnimationFrame-DYt4eGUt.js";import"./useOnMount-08PxQn4d.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-BcjLjXEA.js";import"./useValueAsRef-DCQrAozy.js";import"./useOpenChangeComplete-Dxh-pxEK.js";import"./index-asGjuM_1.js";import"./index-BrbJGfxj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-RLglVp_8.js";import"./RadioGroup-BUOIZrCM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-DL1uBIzz.js";import"./CompositeRoot-CxjltH2d.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-Chvrk3Jq.js";import"./CompositeItem-oXH6fDLo.js";import"./useCompositeItem-l820t1Um.js";import"./FieldItemContext-Bl2RUpFa.js";import"./useAriaLabelledBy-D1pMjA_O.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-vg2kxIjn.js";import"./radio-group-6rO9XcOk.js";/* empty css                 */import"./check-Bqil1n4W.js";import"./circle-B5-0asnX.js";import"./RadioIndicator-DjtV1mPj.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
