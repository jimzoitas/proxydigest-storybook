import{j as i,r as m}from"./iframe-C0bvcu5-.js";import{S as l,F as p}from"./single-choice-filter-Dj83Z4Qy.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Dr-nNDB4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-xlZP7CLH.js";import"./createLucideIcon-DMzETc0P.js";import"./AccordionPanel-BSSjfvS8.js";import"./useControlled-H2B-rUBO.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./useRenderElement-C2gk2x9g.js";import"./CompositeList-BQ-Vqrh-.js";import"./useCompositeListItem-6eQDQR8h.js";import"./useBaseUiId-CMEm2ptJ.js";import"./reason-parts-CrEA8qA-.js";import"./useCollapsiblePanel-D87zzaKl.js";import"./useTransitionStatus-oLds7LT1.js";import"./useAnimationFrame-bVAcItaH.js";import"./useOnMount-DELtq7Qa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-CBUbJ5Vp.js";import"./useValueAsRef-CsMKhEen.js";import"./useOpenChangeComplete-Dcs8PMF0.js";import"./index-BsYJxw-U.js";import"./index-DA-P1CVm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-DLSAiVHl.js";import"./RadioGroup-BQrWzKd0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-B0xvmruU.js";import"./CompositeRoot-sL8zfBm5.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-cKO4YBU6.js";import"./CompositeItem-_5GWa-mO.js";import"./useCompositeItem-BmimBd9y.js";import"./FieldItemContext-DsCHOfzx.js";import"./useAriaLabelledBy-Ckm9Nk9O.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-KnxDNrtE.js";import"./radio-group-D6tJ53WW.js";/* empty css                 */import"./check-_xkggLkQ.js";import"./circle-Oo7ISjeR.js";import"./RadioIndicator-CQEqKvDd.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
