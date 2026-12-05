import{j as a}from"./iframe-CzpW173f.js";/* empty css                      */import{u as d,o as l}from"./store-DyBL6O6V.js";import{B as v}from"./button-nA5xNk2e.js";import{A as c}from"./autosave-status-C5ObF2jq.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BxQmZLYz.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-UACQW5uK.js";import"./schemas-CZ5Z7o0w.js";import"./scale-3PRjY3Q-.js";import"./createLucideIcon-Dkh4xIlP.js";import"./flask-conical-CKQ9eB-K.js";import"./square-pen-C90FKpCo.js";import"./index-BKNus59m.js";import"./index-CEzLPitI.js";import"./index-BIQeTK83.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CHkpYpHz.js";import"./useRender-BIMEW8xC.js";import"./useRenderElement-CDFnWESz.js";import"./Indicator-CzAh9-zy.js";import"./cn-a2cGjBH1.js";import"./Button-DqNVzJn-.js";import"./useButton-C0VOfb7x.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DINw2wbv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Djy9giSK.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-DdDKmBDh.js";import"./ReactStore-CQaJgFAH.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dx51_rqx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BeMVJLU-.js";import"./with-selector-DGjZVxgu.js";import"./FloatingRootStore-CVmwK-VA.js";import"./useOpenChangeComplete-B-F7-Vv6.js";import"./useAnimationFrame-Qs_UOnus.js";import"./useOnMount-DB7Wc4PX.js";import"./useTimeout-CRnBbclo.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CxlKZozH.js";import"./store-C5VXsyJu.js";import"./useValueAsRef-jLnKnzZL.js";import"./useBaseUiId-CEDkNPsR.js";import"./safePolygon-BYCbBMCG.js";import"./useFocus-CcEAbMt5.js";import"./usePopupHandleStore-BWr_uHnj.js";import"./FloatingPortalLite-BifSj9Rb.js";import"./usePositioner-Dcaioc86.js";import"./DirectionContext-BZAQtWcF.js";import"./ProxyLoader-Cix6mWWi.js";import"./numeric-defaults-DiayYBSE.js";import"./useTranslation-DUNn0Exu.js";import"./circle-check-Ems6ZPMe.js";import"./circle-alert-D-Gws1Qu.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Tt={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const Ut=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ut as __namedExportsOrder,Tt as default};
