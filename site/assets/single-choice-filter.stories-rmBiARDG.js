import{j as i,r as m}from"./iframe-BuBpzDvS.js";import{S as l,F as p}from"./single-choice-filter-DUjnjj3z.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-CLGIZqRF.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-YpppmUKn.js";import"./createLucideIcon-BZ7_jfIq.js";import"./AccordionPanel-oV4S3_4v.js";import"./useControlled-C2tl1n--.js";import"./useIsoLayoutEffect-DXPn9dMp.js";import"./useRenderElement-C2WvAVnQ.js";import"./CompositeList-DinW2GWJ.js";import"./useCompositeListItem-CR6hG0ea.js";import"./useBaseUiId-Dimhuu4E.js";import"./reason-parts-D_7mQDEo.js";import"./useCollapsiblePanel-DbBzTe58.js";import"./useTransitionStatus-KCRSJOyL.js";import"./useAnimationFrame-LQxPm92K.js";import"./useOnMount-DKZVvW9H.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-AcloYaQt.js";import"./useValueAsRef-D_JVqE7y.js";import"./useOpenChangeComplete-FDHkp7QX.js";import"./index-D0K21GVz.js";import"./index-CTfe6G0m.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-u-_sfZP0.js";import"./RadioGroup-D40r5IlR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-Bz4tzsm3.js";import"./CompositeRoot-BYOqNGKs.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-DU6JF2QK.js";import"./CompositeItem-bwOAJCO-.js";import"./useCompositeItem-BiHkAUAp.js";import"./FieldItemContext-qzzzk-pg.js";import"./useAriaLabelledBy-yfOxJrBe.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BbuOe7Cs.js";import"./radio-group-tf6D1VY5.js";/* empty css                 */import"./check-DWRWTvaz.js";import"./circle-C20peg7Q.js";import"./RadioIndicator-D2Nh9xVo.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
